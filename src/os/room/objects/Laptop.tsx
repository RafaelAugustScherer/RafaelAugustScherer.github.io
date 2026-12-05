import { INK } from '../colors';
import { DESK_TOP, FACE_UP } from '../layout';
import { Box, Cable, Picture, Tube } from '../RoomObjects';
import type { Paint } from '../useCanvasTexture';

const SHELL = '#3a3d48';
const KEY_ROWS = [1, 4, 7, 10, 13];
const KEY_COLUMNS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const CODE_COLORS = ['#ff7ac8', '#7ff3f3', '#ffe14a', '#92e42e', '#b9a8ff'];
const CODE_LINES = [
  { x: 12, width: 10 },
  { x: 14, width: 22 },
  { x: 16, width: 16 },
  { x: 16, width: 26 },
  { x: 14, width: 8 },
  { x: 12, width: 18 },
  { x: 14, width: 24 },
  { x: 12, width: 6 },
];

const paintKeys: Paint = (ctx) => {
  ctx.fillStyle = '#23252e';
  ctx.fillRect(0, 0, 52, 17);
  ctx.fillStyle = '#6b7186';
  KEY_ROWS.forEach((y) => KEY_COLUMNS.forEach((column) => ctx.fillRect(1 + column * 4, y, 3, 2)));
  ctx.fillRect(13, 13, 23, 2);
};

const paintCode: Paint = (ctx) => {
  ctx.fillStyle = '#0f1626';
  ctx.fillRect(0, 0, 54, 33);
  ctx.fillStyle = '#19223a';
  ctx.fillRect(0, 0, 9, 33);
  ctx.fillStyle = '#232e4d';
  ctx.fillRect(0, 0, 54, 3);
  CODE_LINES.forEach(({ x, width }, line) => {
    ctx.fillStyle = CODE_COLORS[line % CODE_COLORS.length];
    ctx.fillRect(x, 6 + line * 3, width, 1);
  });
};

export const Laptop = () => (
  <group position={[0.62, DESK_TOP, -1.66]} rotation={[0, -0.35, 0]}>
    <Box at={[0, 0.007, 0]} size={[0.3, 0.014, 0.2]} color={SHELL} />
    <Picture at={[0, 0.0145, -0.025]} size={[0.26, 0.085]} pixels={[52, 17]} paint={paintKeys} rotation={FACE_UP} />
    <Box at={[0, 0.0145, 0.06]} size={[0.085, 0.001, 0.05]} color="#4a4e5c" />
    <Tube from={[-0.12, 0.016, -0.1]} to={[0.12, 0.016, -0.1]} radius={0.007} color={INK} />
    <group position={[0, 0.016, -0.1]} rotation={[-0.25, 0, 0]}>
      <Box at={[0, 0.095, 0]} size={[0.3, 0.19, 0.008]} color={SHELL} />
      <Box at={[0, 0.097, 0.0042]} size={[0.284, 0.176, 0.001]} color={INK} />
      <Picture at={[0, 0.097, 0.0052]} size={[0.27, 0.162]} pixels={[54, 33]} paint={paintCode} glowing />
    </group>
    <Cable
      points={[
        [0.15, 0.007, 0.02],
        [0.19, 0.004, -0.02],
        [0.23, 0.004, -0.11],
      ]}
      color={INK}
    />
    <Box at={[0.235, 0.012, -0.14]} size={[0.045, 0.024, 0.07]} color="#cfc8b4" />
  </group>
);
