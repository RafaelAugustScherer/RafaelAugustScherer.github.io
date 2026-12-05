import { INK } from '../colors';
import { DESK_TOP, FACE_UP } from '../layout';
import { Box, Cable, Picture, Tube } from '../RoomObjects';
import type { Paint } from '../useCanvasTexture';

const HOLE_ROWS = [6, 8, 13, 15];
const APP_ROWS = [44, 50, 56];
const LEDS = [
  { x: -0.055, color: '#ff3b3b' },
  { x: -0.035, color: '#92e42e' },
];
const JUMPERS = [
  { x: -0.005, color: '#ff3b3b' },
  { x: 0.005, color: '#ffe14a' },
  { x: 0.015, color: '#2aa5c8' },
];

const paintBreadboard: Paint = (ctx) => {
  ctx.fillStyle = '#e9e4d2';
  ctx.fillRect(0, 0, 68, 22);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(2, 1, 64, 1);
  ctx.fillRect(2, 19, 64, 1);
  ctx.fillStyle = '#2f6fb5';
  ctx.fillRect(2, 3, 64, 1);
  ctx.fillRect(2, 21, 64, 1);
  ctx.fillStyle = '#cfc8b4';
  ctx.fillRect(0, 10, 68, 2);
  ctx.fillStyle = '#8a8474';
  HOLE_ROWS.forEach((y) => {
    for (let x = 2; x < 68; x += 2) ctx.fillRect(x, y, 1, 1);
  });
};

const paintApp: Paint = (ctx) => {
  ctx.fillStyle = '#0c2a3a';
  ctx.fillRect(0, 0, 31, 63);
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, 31, 4);
  ctx.fillStyle = '#2aa5c8';
  ctx.fillRect(0, 4, 31, 8);
  ctx.fillStyle = '#7ff3f3';
  ctx.beginPath();
  ctx.arc(15.5, 28, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c4f66';
  APP_ROWS.forEach((y) => ctx.fillRect(3, y, 25, 4));
  ctx.fillStyle = '#92e42e';
  ctx.fillRect(5, 45, 2, 2);
};

const Board = () => (
  <group position={[-0.03, 0, -0.115]}>
    <Box at={[0, 0.006, 0]} size={[0.07, 0.004, 0.054]} color="#00878f" />
    <Box at={[-0.031, 0.014, -0.012]} size={[0.014, 0.012, 0.014]} color="#cfc8b4" />
    <Box at={[-0.03, 0.013, 0.014]} size={[0.014, 0.01, 0.012]} color={INK} />
    <Box at={[0.008, 0.012, -0.024]} size={[0.048, 0.008, 0.004]} color={INK} />
    <Box at={[0.008, 0.012, 0.024]} size={[0.048, 0.008, 0.004]} color={INK} />
    <Box at={[0.012, 0.01, 0.004]} size={[0.034, 0.004, 0.009]} color={INK} />
  </group>
);

export const FirstProject = () => (
  <group position={[0.56, DESK_TOP, -1.2]}>
    <Box at={[0, 0.006, 0]} size={[0.17, 0.012, 0.056]} color="#e9e4d2" />
    <Picture at={[0, 0.0125, 0]} size={[0.17, 0.055]} pixels={[68, 22]} paint={paintBreadboard} rotation={FACE_UP} />
    {LEDS.map(({ x, color }) => (
      <Tube key={color} from={[x, 0.012, 0.008]} to={[x, 0.028, 0.008]} radius={0.005} color={color} glow={color} />
    ))}
    <Box at={[0.05, 0.016, 0.014]} size={[0.026, 0.008, 0.004]} color={INK} />
    <Box at={[0.05, 0.021, -0.002]} size={[0.028, 0.003, 0.038]} color="#1c4fa0" />
    <Box at={[0.05, 0.0245, -0.008]} size={[0.02, 0.004, 0.02]} color="#cfc8b4" />
    <Board />
    {JUMPERS.map(({ x, color }) => (
      <Cable
        key={color}
        points={[
          [x, 0.013, -0.012],
          [x - 0.012, 0.045, -0.05],
          [x - 0.022, 0.016, -0.091],
        ]}
        color={color}
        radius={0.002}
      />
    ))}
    <group position={[0.16, 0, -0.02]} rotation={[0, 0.15, 0]}>
      <Box at={[0, 0.005, 0]} size={[0.07, 0.01, 0.14]} color={INK} />
      <Picture
        at={[0, 0.0105, 0]}
        size={[0.062, 0.126]}
        pixels={[31, 63]}
        paint={paintApp}
        rotation={FACE_UP}
        glowing
      />
    </group>
  </group>
);
