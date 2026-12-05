import { INK, PAPER } from '../colors';
import { Box, Picture, Tube } from '../RoomObjects';
import type { Triple } from '../RoomObjects';
import type { Paint } from '../useCanvasTexture';

const CARDBOARD = '#b58a55';
const SMALL_CARDBOARD = '#a87d49';
const TAPE = '#e2c79a';
const BARCODE = [3, 5, 6, 9, 11, 12, 15, 17];
const LABEL_LINES = [13, 16];
const ARROWS = [5, 13];
const SIDE_ON: Triple = [0, Math.PI / 2, 0];

const paintLabel: Paint = (ctx) => {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, 32, 20);
  ctx.fillStyle = INK;
  BARCODE.forEach((x) => ctx.fillRect(x, 3, 1, 8));
  ctx.fillStyle = '#8a8474';
  LABEL_LINES.forEach((y) => ctx.fillRect(3, y, 16, 1));
  ctx.fillStyle = '#ff00ea';
  ctx.fillRect(22, 3, 7, 7);
};

const paintThisWayUp: Paint = (ctx) => {
  ctx.fillStyle = CARDBOARD;
  ctx.fillRect(0, 0, 20, 20);
  ctx.fillStyle = '#6e4f2a';
  ARROWS.forEach((x) => {
    ctx.fillRect(x, 8, 2, 8);
    ctx.fillRect(x - 1, 6, 4, 2);
    ctx.fillRect(x - 2, 8, 6, 1);
  });
  ctx.fillRect(3, 17, 14, 1);
};

const OPEN_FLAPS = [
  { hinge: [0, 0.65, 0.15], lean: [0.6, 0, 0], size: [0.32, 0.14, 0.004] },
  { hinge: [0, 0.65, -0.15], lean: [-0.6, 0, 0], size: [0.32, 0.14, 0.004] },
  { hinge: [0.16, 0.65, 0], lean: [0, 0, -0.5], size: [0.004, 0.12, 0.3] },
  { hinge: [-0.16, 0.65, 0], lean: [0, 0, 0.5], size: [0.004, 0.12, 0.3] },
] satisfies { hinge: Triple; lean: Triple; size: Triple }[];

export const ShippingBoxes = () => (
  <group position={[-1.4, 0, -1.6]} rotation={[0, 0.3, 0]}>
    <Box at={[0, 0.2, 0]} size={[0.46, 0.4, 0.4]} color={CARDBOARD} />
    <Box at={[0, 0.402, 0]} size={[0.06, 0.004, 0.4]} color={TAPE} />
    <Box at={[0, 0.34, 0.201]} size={[0.06, 0.12, 0.004]} color={TAPE} />
    <Picture at={[-0.11, 0.2, 0.202]} size={[0.16, 0.1]} pixels={[32, 20]} paint={paintLabel} />
    <Picture at={[0.231, 0.2, 0.05]} size={[0.16, 0.16]} pixels={[20, 20]} paint={paintThisWayUp} rotation={SIDE_ON} />
    <mesh position={[-0.18, 0.414, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.03, 0.012, 6, 14]} />
      <meshLambertMaterial color="#c9a36a" />
    </mesh>
    <group position={[0.05, 0, 0.02]}>
      <Box at={[0, 0.525, 0]} size={[0.32, 0.25, 0.3]} color={SMALL_CARDBOARD} />
      <Box at={[0, 0.645, 0]} size={[0.3, 0.012, 0.28]} color="#5c4122" />
      {OPEN_FLAPS.map(({ hinge, lean, size }) => (
        <group key={hinge.join()} position={hinge} rotation={lean}>
          <Box at={[0, size[1] / 2, 0]} size={size} color={SMALL_CARDBOARD} />
        </group>
      ))}
    </group>
  </group>
);

const FABRIC = '#28407a';
const DARK_FABRIC = '#1d2f5c';

export const Backpack = () => (
  <group position={[-1.25, 0, -1.25]} rotation={[0, 0.8, 0]}>
    <Box at={[0, 0.2, 0]} size={[0.32, 0.4, 0.18]} color={FABRIC} />
    <Box at={[0, 0.425, 0]} size={[0.27, 0.05, 0.15]} color={FABRIC} />
    <Box at={[0, 0.36, 0.091]} size={[0.26, 0.007, 0.004]} color={INK} />
    <Box at={[0, 0.14, 0.105]} size={[0.24, 0.2, 0.035]} color={DARK_FABRIC} />
    <Box at={[0, 0.215, 0.124]} size={[0.2, 0.007, 0.004]} color={INK} />
    <Box at={[0.09, 0.2, 0.126]} size={[0.012, 0.03, 0.006]} color="#cfc8b4" />
    <Tube from={[-0.04, 0.45, 0]} to={[-0.03, 0.49, 0]} radius={0.007} color={INK} />
    <Tube from={[-0.03, 0.49, 0]} to={[0.03, 0.49, 0]} radius={0.007} color={INK} />
    <Tube from={[0.03, 0.49, 0]} to={[0.04, 0.45, 0]} radius={0.007} color={INK} />
    <Box at={[0.175, 0.1, 0.01]} size={[0.035, 0.14, 0.1]} color={DARK_FABRIC} />
    <Tube from={[0.178, 0.1, 0.01]} to={[0.178, 0.27, 0.01]} radius={0.028} color="#2aa5c8" />
    <Tube from={[0.178, 0.27, 0.01]} to={[0.178, 0.29, 0.01]} radius={0.016} color={INK} />
  </group>
);
