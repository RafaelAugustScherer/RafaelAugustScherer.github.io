import styled, { keyframes } from 'styled-components';
import { FLASH_MS, RUMBLE_MS } from './useBlast';
import type { BlastPhase } from './useBlast';

const ROCK_SHAPES = [
  'polygon(12% 30%, 55% 0, 100% 38%, 82% 100%, 20% 88%)',
  'polygon(0 45%, 38% 6%, 92% 18%, 100% 70%, 48% 100%)',
  'polygon(22% 0, 78% 12%, 100% 62%, 60% 100%, 0 72%)',
];
const ROCK_COLORS = ['#6b6257', '#4a443c', '#8a7f70'];

const ROCKS = Array.from({ length: 26 }, (_, rock) => ({
  left: (rock * 37 + 11) % 100,
  size: 20 + ((rock * 13) % 48),
  delay: (rock * 173) % RUMBLE_MS,
  fall: 900 + ((rock * 97) % 700),
  spin: 90 + ((rock * 61) % 300),
  shape: ROCK_SHAPES[rock % ROCK_SHAPES.length],
  color: ROCK_COLORS[rock % ROCK_COLORS.length],
}));

const fall = keyframes`
  to { transform: translateY(calc(100vh + 120px)) rotate(var(--spin)); }
`;

const fade = keyframes`
  0%, 14% { opacity: 1; }
  100% { opacity: 0; }
`;

const glow = keyframes`
  from { opacity: 0.35; }
  to { opacity: 0; }
`;

const Debris = styled.div`
  position: fixed;
  inset: 0;
  z-index: 3;
  overflow: hidden;
  pointer-events: none;
  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const Rock = styled.div`
  position: absolute;
  top: -60px;
  filter: drop-shadow(0 6px 4px rgba(0, 0, 0, 0.5));
  animation: ${fall} ease-in both;
`;

const Flash = styled.div`
  position: fixed;
  inset: 0;
  z-index: 4;
  background: #fff6dc;
  pointer-events: none;
  animation: ${fade} ${FLASH_MS}ms ease-out both;
  @media (prefers-reduced-motion: reduce) {
    animation-name: ${glow};
  }
`;

const Blast = ({ phase }: { phase: BlastPhase }) => {
  if (phase === 'none') return null;

  return (
    <>
      <Debris aria-hidden>
        {ROCKS.map(({ left, size, delay, fall: fallMs, spin, shape, color }) => (
          <Rock
            key={left}
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: color,
              clipPath: shape,
              animationDelay: `${delay}ms`,
              animationDuration: `${fallMs}ms`,
              ['--spin' as string]: `${spin}deg`,
            }}
          />
        ))}
      </Debris>
      {phase === 'flash' && <Flash aria-hidden />}
    </>
  );
};

export default Blast;
