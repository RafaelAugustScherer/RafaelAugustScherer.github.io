import { DESK_TOP, FACE_UP } from '../layout';
import { Box, Picture, Tube } from '../RoomObjects';
import type { Triple } from '../RoomObjects';
import type { Paint } from '../useCanvasTexture';

const PAGES = '#f4efe2';
const INK = '#17132a';
const BOARD = 0.006;
const CODE_ROWS = [30, 34, 38, 42];

const paintEnglishCover: Paint = (ctx) => {
  ctx.fillStyle = '#e8c53a';
  ctx.fillRect(0, 0, 34, 46);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(0, 6, 34, 16);
  ctx.fillStyle = PAGES;
  ctx.font = 'bold 8px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('TOP', 17, 13);
  ctx.fillText('NOTCH', 17, 20);
  ctx.fillStyle = INK;
  ctx.font = 'bold 18px monospace';
  ctx.fillText('1', 17, 40);
};

const paintScienceCover: Paint = (ctx) => {
  ctx.fillStyle = '#1f8a8a';
  ctx.fillRect(0, 0, 38, 50);
  ctx.fillStyle = PAGES;
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('{ }', 19, 18);
  ctx.fillStyle = '#0f4f4f';
  CODE_ROWS.forEach((y, row) => ctx.fillRect(6, y, 26 - row * 5, 2));
};

interface BookProps {
  at: Triple;
  size: Triple;
  cover: string;
  turn?: number;
  front?: { paint: Paint; pixels: [number, number] };
}

const Book = ({ at, size, cover, turn = 0, front }: BookProps) => {
  const [width, thickness, depth] = size;

  return (
    <group position={at} rotation={[0, turn, 0]}>
      <Box at={[0, BOARD / 2, 0]} size={[width, BOARD, depth]} color={cover} />
      <Box at={[0, thickness - BOARD / 2, 0]} size={[width, BOARD, depth]} color={cover} />
      <Box at={[width / 2 - BOARD / 2, thickness / 2, 0]} size={[BOARD, thickness, depth]} color={cover} />
      <Box
        at={[-0.004, thickness / 2, 0]}
        size={[width - 0.016, thickness - BOARD * 2, depth - 0.012]}
        color={PAGES}
      />
      <Box at={[width / 2, thickness / 2, 0]} size={[0.002, thickness / 2, depth / 2]} color={PAGES} />
      {front && (
        <Picture
          at={[0, thickness + 0.001, 0]}
          size={[width - 0.01, depth - 0.01]}
          pixels={front.pixels}
          paint={front.paint}
          rotation={FACE_UP}
        />
      )}
    </group>
  );
};

export const EnglishBooks = () => (
  <group position={[-0.8, DESK_TOP, -1.68]} rotation={[0, 0.2, 0]}>
    <Book at={[0, 0, 0]} size={[0.17, 0.04, 0.23]} cover="#c0392b" />
    <Book at={[0.005, 0.04, 0]} size={[0.165, 0.04, 0.225]} cover="#2f6fb5" turn={0.06} />
    <Book
      at={[-0.004, 0.08, 0.004]}
      size={[0.16, 0.035, 0.22]}
      cover="#e8c53a"
      turn={-0.08}
      front={{ paint: paintEnglishCover, pixels: [34, 46] }}
    />
  </group>
);

export const Textbooks = () => (
  <group position={[-0.54, DESK_TOP, -1.72]} rotation={[0, -0.1, 0]}>
    <Book at={[0, 0, 0]} size={[0.19, 0.06, 0.25]} cover="#5b3fa8" />
    <Book
      at={[0.004, 0.06, 0]}
      size={[0.185, 0.05, 0.245]}
      cover="#1f8a8a"
      turn={0.07}
      front={{ paint: paintScienceCover, pixels: [38, 50] }}
    />
    <Tube from={[-0.05, 0.116, 0.08]} to={[0.06, 0.116, 0.04]} radius={0.004} color={INK} />
    <Tube from={[0.06, 0.116, 0.04]} to={[0.072, 0.116, 0.0356]} radius={0.003} color="#ffb340" />
  </group>
);
