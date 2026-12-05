import { useCallback, useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { reducedMotion } from './reducedMotion';

export type BlastPhase = 'none' | 'rumble' | 'flash';

export const RUMBLE_MS = 2600;
export const FLASH_MS = 2800;

const AFTERSHOCK_MS = 1800;
const QUAKE_MS = RUMBLE_MS + AFTERSHOCK_MS;
const FRAME_MS = 45;
const RUMBLE_PX = 9;
const SHOCKWAVE_PX = 22;

const strengthAt = (ms: number): number => {
  if (ms < RUMBLE_MS) return 2 + (RUMBLE_PX - 2) * (ms / RUMBLE_MS);
  return SHOCKWAVE_PX * (1 - (ms - RUMBLE_MS) / AFTERSHOCK_MS) ** 2;
};

const QUAKE: Keyframe[] = Array.from({ length: Math.ceil(QUAKE_MS / FRAME_MS) + 1 }, (_, frame) => {
  const strength = strengthAt(Math.min(frame * FRAME_MS, QUAKE_MS));
  const x = Math.sin(frame * 12.9898) * strength;
  const y = Math.cos(frame * 78.233) * strength;
  const tilt = Math.sin(frame * 3.7) * strength * 0.04;
  return { transform: `translate(${x}px, ${y}px) rotate(${tilt}deg) scale(${1 + strength * 0.004})` };
});

export const useBlast = (
  stage: RefObject<HTMLDivElement | null>,
  onShockwave: () => void,
  onSettled: () => void
) => {
  const [phase, setPhase] = useState<BlastPhase>('none');

  const detonate = useCallback(() => {
    if (phase !== 'none') return;
    setPhase('rumble');
    if (!reducedMotion.matches) stage.current?.animate(QUAKE, { duration: QUAKE_MS });
  }, [phase, stage]);

  useEffect(() => {
    if (phase === 'none') return;
    const next = () => {
      if (phase === 'rumble') {
        setPhase('flash');
        onShockwave();
        return;
      }
      setPhase('none');
      onSettled();
    };
    const timer = window.setTimeout(next, phase === 'rumble' ? RUMBLE_MS : FLASH_MS);
    return () => window.clearTimeout(timer);
  }, [phase, onShockwave, onSettled]);

  return { phase, detonate };
};
