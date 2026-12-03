import { useEffect, useRef } from 'react';
import type { WindowInstance } from '../types';
import { useOS } from '../osContext';
import { PROJECT_PREFIX } from '../../data/projects';
import { useNarrator } from './narratorContext';
import type { LineId } from './narratorContext';

const lineFor = (win: WindowInstance): LineId | undefined => {
  if (win.appId === 'about') return 'about';
  if (win.appId === 'terminal') return 'terminal';
  const url = win.props.url as string | undefined;
  if (win.appId === 'browser' && url?.startsWith(PROJECT_PREFIX)) return 'project';
  return undefined;
};

export const useNarratorGuide = () => {
  const { state } = useOS();
  const { mode, sayOnce } = useNarrator();
  const onScreen = useRef(new Set<LineId>());

  useEffect(() => {
    const nowOnScreen = new Set<LineId>();
    state.windows.forEach((win) => {
      const line = lineFor(win);
      if (line) nowOnScreen.add(line);
    });
    const justOpened = [...nowOnScreen].find((line) => !onScreen.current.has(line));
    onScreen.current = nowOnScreen;
    if (mode !== 'off' && justOpened) sayOnce(justOpened);
  }, [state.windows, mode, sayOnce]);
};
