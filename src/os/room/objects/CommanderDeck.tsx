import { DESK_TOP, FACE_UP } from '../layout';
import { Box, Picture } from '../RoomObjects';
import type { Triple } from '../RoomObjects';
import type { Paint } from '../useCanvasTexture';

const INK = '#17132a';
const PAPER = '#f4efe2';
const SLEEVE = '#ff00ea';
const CARD_WIDTH = 0.063;
const CARD_LENGTH = 0.088;
const RULES_LINES = [29, 32, 35];

const paintCard =
  (frame: string, art: string): Paint =>
  (ctx) => {
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, 32, 44);
    ctx.fillStyle = frame;
    ctx.fillRect(2, 2, 28, 40);
    ctx.fillStyle = PAPER;
    ctx.fillRect(4, 4, 24, 5);
    ctx.fillRect(4, 26, 24, 14);
    ctx.fillStyle = art;
    ctx.fillRect(4, 10, 24, 14);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(16, 17, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a8474';
    RULES_LINES.forEach((y) => ctx.fillRect(6, y, 20, 1));
  };

const paintCardBack: Paint = (ctx) => {
  ctx.fillStyle = SLEEVE;
  ctx.fillRect(0, 0, 32, 44);
  ctx.fillStyle = '#2a2350';
  ctx.fillRect(3, 3, 26, 38);
  ctx.fillStyle = '#ffb340';
  ctx.beginPath();
  ctx.ellipse(16, 22, 8, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a2350';
  ctx.beginPath();
  ctx.ellipse(16, 22, 5, 9, 0, 0, Math.PI * 2);
  ctx.fill();
};

const HAND = [
  { at: [-0.06, 0.001, 0.005], turn: 0.35, paint: paintCard('#3fa860', '#bfe8c8') },
  { at: [0, 0.0035, 0], turn: 0, paint: paintCard('#3a6fd8', '#bcd4ff') },
  { at: [0.06, 0.006, 0.005], turn: -0.35, paint: paintCard('#c0392b', '#ffc9a8') },
] satisfies { at: Triple; turn: number; paint: Paint }[];

const Card = ({ at, turn, paint }: { at: Triple; turn: number; paint: Paint }) => (
  <group position={at} rotation={[0, turn, 0]}>
    <Box at={[0, 0, 0]} size={[CARD_WIDTH, 0.002, CARD_LENGTH]} color={INK} />
    <Picture at={[0, 0.0012, 0]} size={[CARD_WIDTH, CARD_LENGTH]} pixels={[32, 44]} paint={paint} rotation={FACE_UP} />
  </group>
);

export const CommanderDeck = () => (
  <group position={[-0.36, DESK_TOP, -1.25]} rotation={[0, -0.2, 0]}>
    <Box at={[-0.045, 0.04, -0.1]} size={[0.075, 0.08, 0.068]} color={INK} />
    <Box at={[-0.045, 0.091, -0.1]} size={[0.08, 0.022, 0.073]} color="#ffb340" />
    <Box at={[-0.045, 0.045, -0.065]} size={[0.024, 0.024, 0.002]} color={SLEEVE} rotation={[0, 0, Math.PI / 4]} />
    <Box at={[0.05, 0.016, -0.1]} size={[CARD_WIDTH + 0.002, 0.032, CARD_LENGTH + 0.002]} color={PAPER} />
    <Card at={[0.05, 0.033, -0.1]} turn={0.1} paint={paintCardBack} />
    {HAND.map((card) => (
      <Card key={card.turn} {...card} />
    ))}
    <mesh position={[0.105, 0.012, -0.03]} rotation={[0.4, 0.3, 0]}>
      <icosahedronGeometry args={[0.014, 0]} />
      <meshLambertMaterial color="#ffb340" flatShading />
    </mesh>
    <Box at={[0.11, 0.007, 0.01]} size={[0.014, 0.014, 0.014]} color="#7ff3f3" rotation={[0, 0.5, 0]} />
  </group>
);
