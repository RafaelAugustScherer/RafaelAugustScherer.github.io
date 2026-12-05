import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  COMPANY_LINES,
  NarratorContext,
  REACTION_LINES,
  RETURNING_LINES,
  UNMUFFLED_LINES,
} from './narratorContext';
import type { LineId, NarratorMode, SpokenLine } from './narratorContext';
import { heardIntroOnEarlierVisit, rememberSaid, wasSaid } from './memory';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { createVoice } from './voice';
import type { Voice } from './voice';

const HOLD_AFTER_LINE_MS = 900;
const SILENT_LINE_MS = 6000;
const ASIDES: readonly LineId[] = [...REACTION_LINES, ...COMPANY_LINES];

const audioPath = (lang: string, id: LineId) =>
  `${import.meta.env.BASE_URL}narrator/${lang}/${id}.mp3`;

export const NarratorProvider = ({ children }: { children: ReactNode }) => {
  const { i18n } = useTranslation();
  const { discover } = useDiscoveries();
  const [mode, setMode] = useState<NarratorMode>('off');
  const [spoken, setSpoken] = useState<SpokenLine | null>(null);
  const voice = useRef<Voice | null>(null);
  const clearTimer = useRef<number | undefined>(undefined);
  const instruction = useRef<LineId>('intro');
  const unmuffles = useRef(0);

  const say = useCallback(
    (id: LineId) => {
      if (!voice.current) return;
      const lang = i18n.resolvedLanguage === 'pt' ? 'pt' : 'en';
      const clearAfter = (ms: number) => {
        clearTimer.current = window.setTimeout(() => setSpoken(null), ms);
      };
      window.clearTimeout(clearTimer.current);
      rememberSaid(id);
      setSpoken({ id, lang, progress: 0 });
      voice.current.play(audioPath(lang, id), {
        onProgress: (progress) => setSpoken({ id, lang, progress }),
        onEnd: () => {
          setSpoken({ id, lang, progress: 1 });
          clearAfter(HOLD_AFTER_LINE_MS);
        },
        onError: () => {
          setSpoken({ id, lang, progress: 1 });
          clearAfter(SILENT_LINE_MS);
        },
      });
    },
    [i18n]
  );

  const sayOnce = useCallback(
    (id: LineId) => {
      if (!ASIDES.includes(id)) instruction.current = id;
      if (!wasSaid(id)) say(id);
    },
    [say]
  );

  const repeat = useCallback(() => say(instruction.current), [say]);

  const silence = useCallback(() => {
    window.clearTimeout(clearTimer.current);
    voice.current?.stop();
    setSpoken(null);
  }, []);

  const toggle = useCallback(() => {
    voice.current ??= createVoice();
    if (mode === 'on') {
      voice.current.setMuffled(true);
      setMode('muffled');
      discover('muffle');
      say('muffled');
      return;
    }
    voice.current.setMuffled(false);
    setMode('on');
    if (mode === 'muffled') {
      say(UNMUFFLED_LINES[unmuffles.current % UNMUFFLED_LINES.length]);
      unmuffles.current += 1;
      return;
    }
    discover('narrator');
    if (!heardIntroOnEarlierVisit) {
      say('intro');
      return;
    }
    say(RETURNING_LINES[Math.floor(Math.random() * RETURNING_LINES.length)]);
  }, [mode, say, discover]);

  useEffect(
    () => () => {
      window.clearTimeout(clearTimer.current);
      voice.current?.close();
      voice.current = null;
    },
    []
  );

  const value = useMemo(
    () => ({ mode, spoken, toggle, repeat, sayOnce, silence }),
    [mode, spoken, toggle, repeat, sayOnce, silence]
  );

  return <NarratorContext.Provider value={value}>{children}</NarratorContext.Provider>;
};
