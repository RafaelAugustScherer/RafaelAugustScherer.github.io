import { INK } from '../colors';
import { DESK_TOP } from '../layout';
import { Box, Cable, Picture, Tube } from '../RoomObjects';
import type { Triple } from '../RoomObjects';
import { paintAshSky, paintBlast, paintWasteland } from './outside';

const SIDE_ON: Triple = [0, Math.PI / 2, 0];
const FACE_DOWN: Triple = [Math.PI / 2, 0, 0];
const CRACK = '#14110d';
const RUST = '#5a3a22';

interface Chunk {
  at: Triple;
  size: Triple;
  rotation: Triple;
}

const WALL_EDGE: Chunk[] = [
  { at: [-1.98, 2.28, -1.45], size: [0.03, 0.45, 0.5], rotation: [0.5, 0, 0] },
  { at: [-1.98, 2.3, -0.9], size: [0.03, 0.3, 0.6], rotation: [-0.3, 0, 0] },
  { at: [-1.98, 2.26, -0.3], size: [0.03, 0.5, 0.5], rotation: [0.6, 0, 0] },
  { at: [-1.98, 2.3, 0.3], size: [0.03, 0.35, 0.6], rotation: [-0.5, 0, 0] },
  { at: [-1.98, 0.72, -1.3], size: [0.03, 0.4, 0.6], rotation: [-0.4, 0, 0] },
  { at: [-1.98, 0.7, -0.6], size: [0.03, 0.3, 0.7], rotation: [0.25, 0, 0] },
  { at: [-1.98, 0.74, 0.1], size: [0.03, 0.45, 0.6], rotation: [-0.6, 0, 0] },
  { at: [-1.98, 0.7, 0.55], size: [0.03, 0.3, 0.4], rotation: [0.4, 0, 0] },
  { at: [-1.98, 1.1, -1.6], size: [0.03, 0.6, 0.35], rotation: [0.4, 0, 0] },
  { at: [-1.98, 1.8, -1.62], size: [0.03, 0.6, 0.3], rotation: [-0.5, 0, 0] },
  { at: [-1.98, 1.2, 0.6], size: [0.03, 0.6, 0.3], rotation: [-0.35, 0, 0] },
  { at: [-1.98, 1.9, 0.62], size: [0.03, 0.5, 0.35], rotation: [0.5, 0, 0] },
];

const CEILING_EDGE: Chunk[] = [
  { at: [0.7, 2.68, -1.6], size: [0.4, 0.03, 0.4], rotation: [0, 0.6, 0] },
  { at: [1.2, 2.68, -1.72], size: [0.5, 0.03, 0.3], rotation: [0, -0.3, 0] },
  { at: [1.72, 2.68, -1.5], size: [0.4, 0.03, 0.45], rotation: [0, 0.5, 0] },
  { at: [1.75, 2.68, -0.9], size: [0.3, 0.03, 0.5], rotation: [0, -0.4, 0] },
  { at: [1.3, 2.68, -0.68], size: [0.5, 0.03, 0.3], rotation: [0, 0.35, 0] },
  { at: [0.68, 2.68, -0.95], size: [0.3, 0.03, 0.5], rotation: [0, -0.5, 0] },
];

const RUBBLE: (Chunk & { color: string })[] = [
  { at: [-1.7, 0.08, -0.9], size: [0.3, 0.16, 0.26], rotation: [0.2, 0.5, 0.1], color: '#6b6257' },
  { at: [-1.55, 0.05, -0.3], size: [0.2, 0.1, 0.22], rotation: [0, 1.1, 0.2], color: '#4a443c' },
  { at: [-1.75, 0.06, 0.2], size: [0.26, 0.12, 0.18], rotation: [0.3, 0.2, 0], color: '#8a7f70' },
  { at: [-1.3, 0.04, -0.6], size: [0.14, 0.08, 0.12], rotation: [0, 0.7, 0.3], color: '#6b6257' },
  { at: [-1.1, 0.03, 0.1], size: [0.1, 0.06, 0.1], rotation: [0.4, 0.3, 0], color: '#4a443c' },
  { at: [1.4, 0.09, -1.0], size: [0.34, 0.18, 0.3], rotation: [0.1, 0.4, 0.2], color: '#8a7f70' },
  { at: [1.15, 0.05, -0.7], size: [0.2, 0.1, 0.16], rotation: [0.3, 1.2, 0], color: '#6b6257' },
  { at: [1.6, 0.06, -1.45], size: [0.22, 0.12, 0.2], rotation: [0, 0.2, 0.4], color: '#4a443c' },
  { at: [0.95, 0.04, -0.45], size: [0.12, 0.07, 0.14], rotation: [0.2, 0.9, 0.1], color: '#8a7f70' },
  { at: [0.5, DESK_TOP + 0.03, -1.74], size: [0.1, 0.06, 0.08], rotation: [0.2, 0.6, 0], color: '#6b6257' },
  { at: [-0.25, DESK_TOP + 0.02, -1.8], size: [0.07, 0.04, 0.06], rotation: [0, 0.3, 0.3], color: '#4a443c' },
];

const CRACKS: Triple[][] = [
  [
    [1.0, 2.7, -1.99],
    [0.85, 2.3, -1.99],
    [1.0, 2.0, -1.99],
    [0.8, 1.6, -1.99],
  ],
  [
    [1.99, 2.7, -0.6],
    [1.99, 2.2, -0.4],
    [1.99, 1.9, -0.55],
    [1.99, 1.3, -0.3],
  ],
  [
    [-1.99, 2.4, 0.7],
    [-1.99, 2.55, 1.0],
    [-1.99, 2.7, 1.1],
  ],
];

const Chunks = ({ chunks, color }: { chunks: Chunk[]; color: string }) => (
  <>
    {chunks.map(({ at, size, rotation }) => (
      <Box key={at.join()} at={at} size={size} rotation={rotation} color={color} />
    ))}
  </>
);

export const BlownOutWall = ({ wall, blasting }: { wall: string; blasting: boolean }) => (
  <>
    <Picture
      at={[-1.995, 1.5, -0.5]}
      size={[2.2, 1.6]}
      pixels={[96, 64]}
      paint={blasting ? paintBlast : paintWasteland}
      rotation={SIDE_ON}
      glowing
    />
    <Chunks chunks={WALL_EDGE} color={wall} />
    <Box at={[-1.955, 2.0, -0.75]} size={[0.02, 0.03, 0.9]} rotation={[0.45, 0, 0]} color={INK} />
    <Box at={[-1.955, 1.15, -0.1]} size={[0.02, 0.7, 0.03]} rotation={[-0.3, 0, 0]} color={INK} />
  </>
);

export const Wreckage = ({ ceiling }: { ceiling: string }) => (
  <>
    <Picture
      at={[1.2, 2.695, -1.2]}
      size={[1.1, 1.1]}
      pixels={[32, 32]}
      paint={paintAshSky}
      rotation={FACE_DOWN}
      glowing
    />
    <Chunks chunks={CEILING_EDGE} color={ceiling} />
    <Tube from={[0.8, 2.7, -1.5]} to={[1.3, 2.15, -1.0]} radius={0.03} color={RUST} />
    <Cable
      points={[
        [1.5, 2.7, -0.9],
        [1.5, 2.3, -0.85],
        [1.45, 2.05, -0.9],
      ]}
      color={INK}
    />
    {RUBBLE.map(({ at, size, rotation, color }) => (
      <Box key={at.join()} at={at} size={size} rotation={rotation} color={color} />
    ))}
    {CRACKS.map((points) => (
      <Cable key={points[0].join()} points={points} color={CRACK} radius={0.007} />
    ))}
  </>
);
