import { useEffect, useRef } from 'react';
import type { WindowInstance } from '../types';
import { useOS } from '../osContext';
import { useNarrator } from './narratorContext';
import type { LineId } from './narratorContext';

const PROJECT_PREFIX = 'ras://project/';

const lineFor = (win: WindowInstance): LineId | undefined => {
  if (win.appId === 'about') return 'about';
  if (win.appId === 'terminal') return 'terminal';
  if (win.appId === 'browser' && String(win.props.url ?? '').startsWith(PROJECT_PREFIX)) return 'project';
  return undefined;
};

export const useNarratorGuide = () => {
  const { state } = useOS();
  const { mode, say } = useNarrator();
  const onScreen = useRef(new Set<LineId>());
  const said = useRef(new Set<LineId>());

  useEffect(() => {
    const nowOnScreen = new Set<LineId>();
    state.windows.forEach((win) => {
      const line = lineFor(win);
      if (line) nowOnScreen.add(line);
    });
    const justOpened = [...nowOnScreen].find(
      (line) => !onScreen.current.has(line) && !said.current.has(line)
    );
    onScreen.current = nowOnScreen;
    if (mode === 'off' || !justOpened) return;
    said.current.add(justOpened);
    say(justOpened);
  }, [state.windows, mode, say]);
};
