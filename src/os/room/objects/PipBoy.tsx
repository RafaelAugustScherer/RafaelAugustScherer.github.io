import { INK } from '../colors';
import { DESK_TOP } from '../layout';
import { Box, Picture, Tube } from '../RoomObjects';
import type { Paint } from '../useCanvasTexture';

const SHELL = '#6b7a3a';
const CUFF = '#4f5b2a';
const LEATHER = '#4a3626';
const BRASS = '#b9a15a';
const ARM_HEIGHT = 0.045;
const STATUS_LIGHTS = [
  { x: -0.056, color: '#ff3b3b' },
  { x: -0.036, color: '#ffb340' },
  { x: -0.016, color: '#92e42e' },
];
const SCREEN_BARS = [6, 14, 22, 30];

const paintScreen: Paint = (ctx) => {
  ctx.fillStyle = '#0c2410';
  ctx.fillRect(0, 0, 44, 27);
  ctx.fillStyle = '#5dff6a';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('04:59', 22, 14);
  ctx.fillRect(4, 18, 36, 1);
  SCREEN_BARS.forEach((x) => ctx.fillRect(x, 21, 6, 3));
};

export const PipBoy = () => (
  <group position={[-0.58, DESK_TOP, -1.3]} rotation={[0, 0.5, 0]}>
    <Tube from={[-0.075, ARM_HEIGHT, -0.01]} to={[0.075, ARM_HEIGHT, -0.01]} radius={0.045} color={CUFF} />
    <Tube from={[-0.077, ARM_HEIGHT, -0.01]} to={[0.077, ARM_HEIGHT, -0.01]} radius={0.034} color={INK} />
    <Tube from={[-0.062, ARM_HEIGHT, -0.01]} to={[-0.046, ARM_HEIGHT, -0.01]} radius={0.047} color={LEATHER} />
    <Tube from={[0.046, ARM_HEIGHT, -0.01]} to={[0.062, ARM_HEIGHT, -0.01]} radius={0.047} color={LEATHER} />
    <group position={[0, 0.072, 0.03]} rotation={[-0.45, 0, 0]}>
      <Box at={[0, 0, 0]} size={[0.16, 0.085, 0.03]} color={SHELL} />
      <Box at={[-0.018, 0.002, 0.016]} size={[0.102, 0.066, 0.004]} color="#2a3018" />
      <Picture at={[-0.018, 0.002, 0.0185]} size={[0.088, 0.054]} pixels={[44, 27]} paint={paintScreen} glowing />
      <Tube from={[0.056, 0.016, 0.015]} to={[0.056, 0.016, 0.03]} radius={0.015} color={BRASS} />
      <Box at={[0.056, 0.022, 0.031]} size={[0.004, 0.014, 0.002]} color={INK} />
      <Tube from={[0.046, -0.024, 0.015]} to={[0.046, -0.024, 0.022]} radius={0.006} color="#c0392b" />
      <Tube from={[0.066, -0.024, 0.015]} to={[0.066, -0.024, 0.022]} radius={0.006} color="#cfc8b4" />
      {STATUS_LIGHTS.map(({ x, color }) => (
        <Box key={color} at={[x, 0.045, 0.004]} size={[0.012, 0.006, 0.012]} color={color} glow={color} />
      ))}
    </group>
  </group>
);
