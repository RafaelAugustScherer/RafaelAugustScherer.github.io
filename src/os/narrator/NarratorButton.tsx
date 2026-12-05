import { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useOS } from '../osContext';
import { useNarrator } from './narratorContext';
import type { NarratorMode } from './narratorContext';

const STARTED_KEY = 'ras-os-narrator-started';

const MIC = [
  '...#####...',
  '..#######..',
  '..#######..',
  '..#######..',
  '..#######..',
  '#.#######.#',
  '#.#######.#',
  '#..#####..#',
  '#.........#',
  '.#.......#.',
  '..#######..',
  '.....#.....',
  '.....#.....',
  '..#######..',
];

const GAG = [
  '..........#',
  '.........#.',
  '........#..',
  '........#..',
  '.......#...',
  '......#....',
  '.....#.....',
  '.....#.....',
  '....#......',
  '...#.......',
  '..#........',
  '..#........',
  '.#.........',
  '#..........',
];

const ARROW = [
  '...#.....',
  '..##.....',
  '.########',
  '#########',
  '.########',
  '..##.....',
  '...#.....',
];

const QUESTION = [
  '.#####.',
  '##...##',
  '##...##',
  '....##.',
  '...##..',
  '..##...',
  '..##...',
  '.......',
  '..##...',
  '..##...',
];

const pixelPath = (rows: string[]) =>
  rows
    .flatMap((row, y) => [...row].map((cell, x) => (cell === '#' ? `M${x} ${y}h1v1h-1z` : '')))
    .join('');

const MIC_PATH = pixelPath(MIC);
const GAG_PATH = pixelPath(GAG);
const ARROW_PATH = pixelPath(ARROW);
const QUESTION_PATH = pixelPath(QUESTION);

const breathe = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.72; }
  50% { transform: scale(1.1); opacity: 1; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 4px 4px 0 var(--ground-deep), 0 0 0 rgba(1, 251, 251, 0); }
  50% { box-shadow: 4px 4px 0 var(--ground-deep), 0 0 22px rgba(1, 251, 251, 0.7); }
`;

const Corner = styled.div`
  position: absolute;
  left: 18px;
  bottom: 18px;
  z-index: 350;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  pointer-events: auto;
`;

const Button = styled.button<{ $mode: NarratorMode; $calling: boolean }>`
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  background: var(--surface);
  border: 2px solid ${({ $mode }) => ($mode === 'on' ? 'var(--cyan)' : 'var(--line)')};
  box-shadow: 4px 4px 0 var(--ground-deep);
  color: ${({ $mode, $calling }) => ($mode === 'on' || $calling ? 'var(--cyan)' : 'var(--text-dim)')};
  animation: ${({ $calling }) => ($calling ? glow : 'none')} 2.6s ease-in-out infinite;
  &:hover {
    color: var(--cyan);
    border-color: var(--cyan-dim);
  }
  &:active {
    transform: translate(2px, 2px);
    box-shadow: 2px 2px 0 var(--ground-deep);
  }
  svg {
    width: 22px;
    height: 28px;
  }
  .gag {
    color: var(--magenta);
  }
`;

const Repeat = styled.button`
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  background: var(--surface);
  border: 2px solid var(--line);
  box-shadow: 3px 3px 0 var(--ground-deep);
  color: var(--text-dim);
  &:hover {
    color: var(--cyan);
    border-color: var(--cyan-dim);
  }
  &:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 var(--ground-deep);
  }
  svg {
    width: 11px;
    height: 16px;
  }
`;

const Hint = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--mono);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cyan);
  text-shadow: 0 0 10px rgba(1, 251, 251, 0.45);
  pointer-events: none;
  user-select: none;
  transform-origin: left center;
  animation: ${breathe} 2.6s ease-in-out infinite;
  svg {
    width: 45px;
    height: 35px;
  }
  span {
    width: min-content;
    line-height: 1.15;
  }
`;

const startedBefore = () => {
  try {
    return localStorage.getItem(STARTED_KEY) === '1';
  } catch {
    return false;
  }
};

const rememberStarted = () => {
  try {
    localStorage.setItem(STARTED_KEY, '1');
  } catch {
    // ignore: private mode / storage disabled
  }
};

const NarratorButton = () => {
  const { t } = useTranslation();
  const { state } = useOS();
  const { mode, toggle, repeat } = useNarrator();
  const [showHint] = useState(() => !startedBefore());
  const calling = mode === 'off' && showHint;

  const label = {
    off: t('narrator.start'),
    on: t('narrator.muffle'),
    muffled: t('narrator.unmuffle'),
  }[mode];

  const onClick = () => {
    rememberStarted();
    toggle();
  };

  return (
    <Corner>
      <Button $mode={mode} $calling={calling} aria-label={label} title={label} onClick={onClick}>
        <svg viewBox="0 0 11 14" shapeRendering="crispEdges" aria-hidden>
          <path d={MIC_PATH} fill="currentColor" />
          {mode === 'muffled' && <path className="gag" d={GAG_PATH} fill="currentColor" />}
        </svg>
      </Button>
      {mode === 'on' && state.screen === 'desktop' && (
        <Repeat aria-label={t('narrator.repeat')} title={t('narrator.repeat')} onClick={repeat}>
          <svg viewBox="0 0 7 10" shapeRendering="crispEdges" aria-hidden>
            <path d={QUESTION_PATH} fill="currentColor" />
          </svg>
        </Repeat>
      )}
      {calling && (
        <Hint aria-hidden>
          <svg viewBox="0 0 9 7" shapeRendering="crispEdges">
            <path d={ARROW_PATH} fill="currentColor" />
          </svg>
          <span>{t('narrator.start')}</span>
        </Hint>
      )}
    </Corner>
  );
};

export default NarratorButton;
