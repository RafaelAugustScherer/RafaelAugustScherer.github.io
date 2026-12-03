import { useEffect, useRef } from 'react';
import type { WindowInstance } from '../types';
import { useOS } from '../osContext';
import { PROJECT_PREFIX } from '../../data/projects';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { REACTION_LINES, useNarrator } from './narratorContext';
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
  const { found } = useDiscoveries();
  const onScreen = useRef(new Set<LineId>());
  const knownFound = useRef(found);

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

  useEffect(() => {
    const justFound = found.find((id) => !knownFound.current.includes(id));
    knownFound.current = found;
    const reaction = REACTION_LINES.find((line) => line === justFound);
    if (mode !== 'off' && reaction) sayOnce(reaction);
  }, [found, mode, sayOnce]);
};
