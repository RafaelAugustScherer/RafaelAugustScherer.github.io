import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { usePresence } from '../presence/presenceContext';
import { reducedMotion } from './reducedMotion';

export type BlastPhase = 'none' | 'rumble' | 'flash';

export const RUMBLE_MS = 2600;
export const FLASH_MS = 2800;

const AFTERSHOCK_MS = 1800;
const QUAKE_MS = RUMBLE_MS + AFTERSHOCK_MS;
const FRAME_MS = 45;
const RUMBLE_PX = 9;
const SHOCKWAVE_PX = 22;

const TREMOR_MS = 1600;
const TREMOR_PX = 5;

const quakeStrengthAt = (ms: number): number => {
  if (ms < RUMBLE_MS) return 2 + (RUMBLE_PX - 2) * (ms / RUMBLE_MS);
  return SHOCKWAVE_PX * (1 - (ms - RUMBLE_MS) / AFTERSHOCK_MS) ** 2;
};

const tremorStrengthAt = (ms: number): number => TREMOR_PX * Math.sin((Math.PI * ms) / TREMOR_MS);

const shakeFrames = (durationMs: number, strengthAt: (ms: number) => number): Keyframe[] =>
  Array.from({ length: Math.ceil(durationMs / FRAME_MS) + 1 }, (_, frame) => {
    const strength = strengthAt(Math.min(frame * FRAME_MS, durationMs));
    const x = Math.sin(frame * 12.9898) * strength;
    const y = Math.cos(frame * 78.233) * strength;
    const tilt = Math.sin(frame * 3.7) * strength * 0.04;
    return { transform: `translate(${x}px, ${y}px) rotate(${tilt}deg) scale(${1 + strength * 0.004})` };
  });

const QUAKE = shakeFrames(QUAKE_MS, quakeStrengthAt);
const TREMOR = shakeFrames(TREMOR_MS, tremorStrengthAt);

export const useTremor = (stage: RefObject<HTMLDivElement | null>) => {
  const { tremors } = usePresence();

  useEffect(() => {
    if (tremors && !reducedMotion.matches) stage.current?.animate(TREMOR, { duration: TREMOR_MS });
  }, [tremors, stage]);
};

export const useBlast = (
  stage: RefObject<HTMLDivElement | null>,
  onShockwave: () => void,
  onSettled: () => void
) => {
  const [phase, setPhase] = useState<BlastPhase>('none');
  const blasting = useRef(false);

  const detonate = useCallback(() => {
    if (blasting.current) return;
    blasting.current = true;
    setPhase('rumble');
    if (!reducedMotion.matches) stage.current?.animate(QUAKE, { duration: QUAKE_MS });
  }, [stage]);

  useEffect(() => {
    if (phase === 'none') return;
    const next = () => {
      if (phase === 'rumble') {
        setPhase('flash');
        onShockwave();
        return;
      }
      blasting.current = false;
      setPhase('none');
      onSettled();
    };
    const timer = window.setTimeout(next, phase === 'rumble' ? RUMBLE_MS : FLASH_MS);
    return () => window.clearTimeout(timer);
  }, [phase, onShockwave, onSettled]);

  return { phase, detonate };
};
