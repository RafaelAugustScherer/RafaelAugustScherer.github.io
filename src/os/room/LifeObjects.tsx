import { DESK_TOP } from './layout';
import { Box } from './RoomObjects';
import { useCanvasTexture } from './useCanvasTexture';

const NOTE_COLORS = ['#92e42e', '#ffe14a', '#ff7ac8'];
const NOTE_COLUMNS = [0, 1, 2, 3, 4];
const NOTE_ROWS = [0, 1, 2];
const CLONED_TOWERS = [-1, -0.45, 0.1];
const DAY_COLUMNS = [0, 1, 2, 3, 4, 5, 6];
const DAY_ROWS = [0, 1, 2, 3, 4];

const paintCalendar = (year: number): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 120;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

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
  return canvas;
};

export const Calendar = ({ year }: { year: number }) => {
  const page = useCanvasTexture(paintCalendar, year);

  return (
    <group position={[-0.78, 1.52, -1.99]}>
      <Box at={[0, 0, 0]} size={[0.34, 0.42, 0.008]} color="#cfc8b4" />
      <Box at={[0, 0.215, 0.002]} size={[0.02, 0.02, 0.012]} color="#17132a" />
      <mesh position={[0, 0, 0.006]}>
        <planeGeometry args={[0.32, 0.4]} />
        <meshBasicMaterial map={page} />
      </mesh>
    </group>
  );
};

export const EnglishBooks = () => (
  <group position={[-0.8, DESK_TOP, -1.68]} rotation={[0, 0.2, 0]}>
    <Box at={[0, 0.02, 0]} size={[0.17, 0.04, 0.23]} color="#c0392b" />
    <Box at={[0.005, 0.06, 0]} size={[0.165, 0.04, 0.225]} color="#2f6fb5" />
    <Box at={[-0.004, 0.098, 0.004]} size={[0.16, 0.035, 0.22]} color="#e8c53a" />
  </group>
);

export const FirstProject = () => (
  <group position={[0.56, DESK_TOP, -1.2]}>
    <Box at={[0, 0.008, 0]} size={[0.17, 0.016, 0.06]} color="#e9e4d2" />
    <Box at={[-0.05, 0.022, 0]} size={[0.012, 0.012, 0.012]} color="#ff3b3b" glow="#ff3b3b" />
    <Box at={[0, 0.022, 0.01]} size={[0.012, 0.012, 0.012]} color="#92e42e" glow="#92e42e" />
    <Box at={[0.05, 0.024, 0]} size={[0.035, 0.016, 0.03]} color="#1c4fa0" />
    <Box at={[0.16, 0.006, 0.02]} size={[0.07, 0.012, 0.13]} color="#17132a" />
    <Box at={[0.16, 0.0125, 0.02]} size={[0.058, 0.002, 0.11]} color="#0c2a3a" glow="#2aa5c8" />
  </group>
);

export const Backpack = () => (
  <group position={[-1.3, 0, -1.78]}>
    <Box at={[0, 0.22, 0]} size={[0.32, 0.44, 0.2]} color="#28407a" />
    <Box at={[0, 0.14, 0.105]} size={[0.22, 0.18, 0.03]} color="#1d2f5c" />
    <Box at={[0, 0.46, 0]} size={[0.08, 0.04, 0.04]} color="#17132a" />
  </group>
);

export const Server = () => (
  <group position={[1.35, 0, -1.7]}>
    <Box at={[0, 0.35, 0]} size={[0.5, 0.7, 0.5]} color="#343846" />
    <Box at={[0, 0.55, 0.252]} size={[0.44, 0.12, 0.01]} color="#555a6c" />
    <Box at={[0, 0.37, 0.252]} size={[0.44, 0.12, 0.01]} color="#555a6c" />
    <Box at={[0, 0.19, 0.252]} size={[0.44, 0.12, 0.01]} color="#555a6c" />
    <Box at={[-0.17, 0.55, 0.26]} size={[0.015, 0.015, 0.004]} color="#92e42e" glow="#92e42e" />
    <Box at={[-0.17, 0.37, 0.26]} size={[0.015, 0.015, 0.004]} color="#92e42e" glow="#92e42e" />
    <Box at={[-0.17, 0.19, 0.26]} size={[0.015, 0.015, 0.004]} color="#ffb340" glow="#ffb340" />
  </group>
);

export const ClonedTowers = () => (
  <>
    {CLONED_TOWERS.map((z) => (
      <group key={z} position={[1.78, 0, z]}>
        <Box at={[0, 0.23, 0]} size={[0.2, 0.46, 0.44]} color="#cfc8b4" />
        <Box at={[-0.102, 0.33, 0]} size={[0.004, 0.03, 0.14]} color="#8a8474" />
        <Box at={[-0.102, 0.4, 0.15]} size={[0.004, 0.012, 0.012]} color="#92e42e" glow="#92e42e" />
      </group>
    ))}
  </>
);

export const StickyNotes = () => (
  <>
    {NOTE_COLUMNS.map((column) =>
      NOTE_ROWS.map((row) => (
        <Box
          key={`${column}-${row}`}
          at={[-0.3 + column * 0.15, 1.52 + row * 0.13, -1.992]}
          size={[0.1, 0.1, 0.004]}
          color={NOTE_COLORS[(column + row) % NOTE_COLORS.length]}
        />
      ))
    )}
  </>
);

export const ShippingBoxes = () => (
  <group position={[-1.4, 0, -1.6]} rotation={[0, 0.3, 0]}>
    <Box at={[0, 0.2, 0]} size={[0.46, 0.4, 0.4]} color="#b58a55" />
    <Box at={[0, 0.402, 0]} size={[0.06, 0.004, 0.4]} color="#e2c79a" />
    <Box at={[0.03, 0.53, 0.02]} size={[0.32, 0.26, 0.3]} color="#a87d49" />
    <Box at={[0.03, 0.662, 0.02]} size={[0.05, 0.004, 0.3]} color="#e2c79a" />
  </group>
);

export const Textbooks = () => (
  <group position={[-0.54, DESK_TOP, -1.72]} rotation={[0, -0.1, 0]}>
    <Box at={[0, 0.03, 0]} size={[0.19, 0.06, 0.25]} color="#5b3fa8" />
    <Box at={[0.004, 0.085, 0]} size={[0.185, 0.05, 0.245]} color="#1f8a8a" />
  </group>
);

export const Laptop = () => (
  <group position={[0.62, DESK_TOP, -1.66]} rotation={[0, -0.35, 0]}>
    <Box at={[0, 0.008, 0]} size={[0.3, 0.016, 0.2]} color="#3a3d48" />
    <Box at={[0, 0.1, -0.105]} size={[0.3, 0.19, 0.01]} color="#3a3d48" rotation={[-0.25, 0, 0]} />
    <Box at={[0, 0.1, -0.098]} size={[0.27, 0.16, 0.004]} color="#0b2440" glow="#2a7de1" rotation={[-0.25, 0, 0]} />
  </group>
);
