import { useCallback } from 'react';
import { Box, Cable, Picture, Tube } from '../RoomObjects';
import type { Triple } from '../RoomObjects';
import { useCanvasTexture } from '../useCanvasTexture';
import type { Paint } from '../useCanvasTexture';

const INK = '#17132a';
const DAY_COLUMNS = [0, 1, 2, 3, 4, 5, 6];
const DAY_ROWS = [0, 1, 2, 3, 4];

const paintCalendar = (ctx: CanvasRenderingContext2D, year: number) => {
  ctx.fillStyle = '#f4efe2';
  ctx.fillRect(0, 0, 96, 120);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(0, 6, 96, 22);
  ctx.fillStyle = '#17132a';
  ctx.fillRect(0, 0, 96, 6);
  ctx.fillStyle = '#f4efe2';
  for (let x = 6; x < 96; x += 12) ctx.fillRect(x, 2, 4, 2);
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(String(year), 48, 22);

  DAY_COLUMNS.forEach((column) => {
    const x = 8 + column * 12;
    const weekend = column === 0 || column === 6;
    ctx.fillStyle = '#8a8474';
    ctx.fillRect(x, 34, 8, 2);
    ctx.fillStyle = weekend ? '#e6b3a6' : '#d8d0bc';
    DAY_ROWS.forEach((row) => ctx.fillRect(x, 42 + row * 14, 8, 8));
  });
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 68, 12, 12);
};

export const Calendar = ({ year }: { year: number }) => {
  const paint = useCallback((ctx: CanvasRenderingContext2D) => paintCalendar(ctx, year), [year]);
  const page = useCanvasTexture(96, 120, paint);

  return (
    <group position={[-0.78, 1.52, -1.99]}>
      <Box at={[0, 0, 0]} size={[0.34, 0.42, 0.008]} color="#cfc8b4" />
      <Box at={[0, 0.215, 0.002]} size={[0.02, 0.02, 0.012]} color={INK} />
      <mesh position={[0, 0, 0.006]}>
        <planeGeometry args={[0.32, 0.4]} />
        <meshBasicMaterial map={page} />
      </mesh>
    </group>
  );
};

const NOTE_COLUMNS = [0, 1, 2, 3, 4];
const NOTE_ROWS = [0, 1, 2];
const NOTE_TILTS = [-0.08, 0.05, 0, 0.09, -0.04];

const paintNote =
  (paper: string, scribbles: [number, number][]): Paint =>
  (ctx) => {
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, 20, 20);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.fillRect(0, 0, 20, 3);
    ctx.fillStyle = INK;
    scribbles.forEach(([x, width], row) => ctx.fillRect(x, 6 + row * 3, width, 1));
  };

const NOTES = [
  paintNote('#92e42e', [
    [3, 12],
    [3, 9],
    [3, 13],
  ]),
  paintNote('#ffe14a', [
    [3, 8],
    [5, 11],
    [5, 7],
    [3, 10],
  ]),
  paintNote('#ff7ac8', [
    [4, 13],
    [4, 6],
  ]),
];

export const StickyNotes = () => (
  <>
    {NOTE_COLUMNS.map((column) =>
      NOTE_ROWS.map((row) => (
        <Picture
          key={`${column}-${row}`}
          at={[-0.3 + column * 0.15, 1.52 + row * 0.13, -1.992]}
          size={[0.1, 0.1]}
          pixels={[20, 20]}
          paint={NOTES[(column + row) % NOTES.length]}
          rotation={[0, 0, NOTE_TILTS[(column * 2 + row) % NOTE_TILTS.length]]}
        />
      ))
    )}
  </>
);

const paintSunset: Paint = (ctx) => {
  const sky = ctx.createLinearGradient(0, 0, 0, 64);
  sky.addColorStop(0, '#0b0620');
  sky.addColorStop(0.62, '#3a1058');
  sky.addColorStop(1, '#0b0912');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 96, 64);

  const sun = ctx.createLinearGradient(0, 8, 0, 42);
  sun.addColorStop(0, '#ffb340');
  sun.addColorStop(1, '#ff00ea');
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(48, 26, 17, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3a1058';
  for (let y = 26; y < 44; y += 4) ctx.fillRect(28, y, 40, 1);

  ctx.fillStyle = '#0b0912';
  ctx.fillRect(0, 42, 96, 22);
  ctx.fillStyle = '#01fbfb';
  for (let y = 44; y < 64; y += 5) ctx.fillRect(0, y, 96, 1);
  for (let x = 0; x < 96; x += 12) ctx.fillRect(x, 42, 1, 22);
};

const paintDusk: Paint = (ctx) => {
  const sky = ctx.createLinearGradient(0, 0, 0, 64);
  sky.addColorStop(0, '#16224f');
  sky.addColorStop(0.7, '#d9785a');
  sky.addColorStop(1, '#f2b46a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 96, 64);
  ctx.fillStyle = '#141a2e';
  ctx.fillRect(0, 50, 96, 14);
  ctx.fillRect(10, 40, 14, 10);
  ctx.fillRect(40, 34, 10, 16);
  ctx.fillRect(66, 43, 18, 7);
};

const CACTUS: Triple = [-1.9, 0.93, -1.08];
const CACTUS_GREEN = '#3fa860';

export const Window = ({ outrun }: { outrun: boolean }) => {
  const outside = useCanvasTexture(96, 64, outrun ? paintSunset : paintDusk);
  const [cactusX, sill, cactusZ] = CACTUS;

  return (
    <>
      <Box at={[-2, 1.5, -0.5]} size={[0.06, 1.14, 1.54]} color={INK} />
      <mesh position={[-1.965, 1.5, -0.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.4, 1]} />
        <meshBasicMaterial map={outside} />
      </mesh>
      <Box at={[-1.96, 1.5, -0.5]} size={[0.02, 1, 0.03]} color={INK} />
      <Box at={[-1.96, 1.5, -0.5]} size={[0.02, 0.03, 1.4]} color={INK} />
      <Box at={[-1.95, 1.44, -0.46]} size={[0.02, 0.08, 0.02]} color="#cfc8b4" />
      <Box at={[-1.91, 0.915, -0.5]} size={[0.18, 0.03, 1.62]} color={INK} />
      <Tube from={[cactusX, sill, cactusZ]} to={[cactusX, sill + 0.06, cactusZ]} radius={0.04} color="#b5653a" />
      <Tube
        from={[cactusX, sill + 0.06, cactusZ]}
        to={[cactusX, sill + 0.19, cactusZ]}
        radius={0.022}
        color={CACTUS_GREEN}
      />
      <Cable
        points={[
          [cactusX, sill + 0.11, cactusZ],
          [cactusX, sill + 0.11, cactusZ + 0.05],
          [cactusX, sill + 0.16, cactusZ + 0.05],
        ]}
        color={CACTUS_GREEN}
        radius={0.012}
      />
    </>
  );
};
