import { useThree } from '@react-three/fiber';
import { THIS_YEAR } from '../era';
import { DESK_TOP, SCREEN_CENTER, SCREEN_HEIGHT } from './layout';
import { Bike, Box, CommanderDeck, Pickable, PipBoy } from './RoomObjects';
import type { PickHandlers } from './RoomObjects';
import {
  Backpack,
  Calendar,
  ClonedTowers,
  EnglishBooks,
  FirstProject,
  Laptop,
  Server,
  ShippingBoxes,
  StickyNotes,
  Textbooks,
} from './LifeObjects';
import { useCanvasTexture } from './useCanvasTexture';

const BEZEL = 0.035;
const MONITOR_DEPTH = 0.38;
const OUTRUN_SINCE = 2022;
const CODE_SINCE = 2017;

const paintSunset = (): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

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
  return canvas;
};

const paintDusk = (): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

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
  return canvas;
};

const paintDay = (): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const sky = ctx.createLinearGradient(0, 0, 0, 64);
  sky.addColorStop(0, '#5aa9f2');
  sky.addColorStop(1, '#cfe9ff');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 96, 64);
  ctx.fillStyle = '#ffe14a';
  ctx.fillRect(68, 8, 10, 10);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(14, 14, 22, 5);
  ctx.fillRect(20, 10, 12, 4);
  ctx.fillStyle = '#4f9a4a';
  ctx.fillRect(0, 48, 96, 16);
  return canvas;
};

const paintOutside = (year: number): HTMLCanvasElement => {
  if (year >= OUTRUN_SINCE) return paintSunset();
  if (year >= CODE_SINCE) return paintDusk();
  return paintDay();
};

const surfacesOf = (year: number) => {
  if (year >= OUTRUN_SINCE) return { floor: '#241d44', ceiling: '#17132a', wall: '#2a2350', sideWall: '#2f2668', rug: '#3b3270' };
  if (year >= CODE_SINCE) return { floor: '#3a3340', ceiling: '#2b2d3c', wall: '#454c6a', sideWall: '#4c5474', rug: '#5a4a52' };
  return { floor: '#6b5a48', ceiling: '#9aa0a8', wall: '#8b93a3', sideWall: '#959dad', rug: '#7a6a8c' };
};

const Room = ({ year, ...pick }: PickHandlers & { year: number }) => {
  const { size } = useThree();
  const screenWidth = (SCREEN_HEIGHT * size.width) / size.height;
  const [screenX, screenY, screenZ] = SCREEN_CENTER.toArray();

  const outside = useCanvasTexture(paintOutside, year);
  const surfaces = surfacesOf(year);
  const outrun = year >= OUTRUN_SINCE;

  return (
    <>
      <pointLight color="#7ff3f3" intensity={2.4} decay={1.2} distance={4} position={[screenX, screenY + 0.1, screenZ + 0.7]} />
      {outrun ? (
        <>
          <ambientLight color="#b9a8ff" intensity={1.5} />
          <pointLight color="#ff5fd0" intensity={7} decay={1.2} distance={6} position={[-1.4, 1.6, -0.4]} />
          <pointLight color="#ffb340" intensity={6} decay={1.2} distance={6} position={[1.2, 2.3, 0.9]} />
        </>
      ) : (
        <>
          <ambientLight color="#fff1dc" intensity={1.7} />
          <pointLight color="#ffe2b0" intensity={8} decay={1.2} distance={6} position={[0.4, 2.4, 0.2]} />
        </>
      )}

      <Box at={[0, -0.05, 0]} size={[4.4, 0.1, 4.4]} color={surfaces.floor} />
      <Box at={[0, 2.75, 0]} size={[4.4, 0.1, 4.4]} color={surfaces.ceiling} />
      <Box at={[0, 1.35, -2.05]} size={[4.4, 2.8, 0.1]} color={surfaces.wall} />
      <Box at={[0, 1.35, 2.05]} size={[4.4, 2.8, 0.1]} color={surfaces.wall} />
      <Box at={[-2.05, 1.35, 0]} size={[0.1, 2.8, 4.4]} color={surfaces.sideWall} />
      <Box at={[2.05, 1.35, 0]} size={[0.1, 2.8, 4.4]} color={surfaces.sideWall} />
      <Box at={[0, 0.005, -0.6]} size={[2.2, 0.01, 1.6]} color={surfaces.rug} />

      <Box at={[0, DESK_TOP - 0.025, -1.55]} size={[1.9, 0.05, 0.8]} color="#6d4a2f" />
      <Box at={[-0.9, (DESK_TOP - 0.05) / 2, -1.55]} size={[0.05, DESK_TOP - 0.05, 0.76]} color="#4f3421" />
      <Box at={[0.9, (DESK_TOP - 0.05) / 2, -1.55]} size={[0.05, DESK_TOP - 0.05, 0.76]} color="#4f3421" />

      <Box
        at={[screenX, screenY, screenZ - MONITOR_DEPTH / 2 - 0.004]}
        size={[screenWidth + BEZEL * 2, SCREEN_HEIGHT + BEZEL * 2, MONITOR_DEPTH]}
        color="#cfc8b4"
      />
      <Box at={[screenX, DESK_TOP + 0.09, screenZ - 0.2]} size={[0.12, 0.18, 0.12]} color="#a9a290" />
      <Box at={[screenX, DESK_TOP + 0.012, screenZ - 0.2]} size={[0.34, 0.024, 0.26]} color="#a9a290" />
      <Pickable id="screen" {...pick}>
        <mesh position={[screenX, screenY, screenZ - 0.002]}>
          <planeGeometry args={[screenWidth, SCREEN_HEIGHT]} />
          <meshBasicMaterial color="#05040a" />
        </mesh>
      </Pickable>

      <Box at={[0, DESK_TOP + 0.012, -1.26]} size={[0.44, 0.024, 0.15]} color="#cfc8b4" />
      <Box at={[0.36, DESK_TOP + 0.014, -1.27]} size={[0.06, 0.028, 0.1]} color="#cfc8b4" />
      {outrun && <Box at={[0.72, DESK_TOP + 0.05, -1.4]} size={[0.08, 0.1, 0.08]} color="#ff00ea" />}

      <Pickable id="tower" {...pick}>
        <Box at={[0.66, 0.24, -1.6]} size={[0.2, 0.46, 0.46]} color="#cfc8b4" />
        <Box at={[0.66, 0.4, -1.366]} size={[0.012, 0.012, 0.004]} color="#92e42e" glow="#92e42e" />
        <Box at={[0.66, 0.3, -1.366]} size={[0.14, 0.03, 0.004]} color="#8a8474" />
      </Pickable>

      <Pickable id="window" {...pick}>
        <Box at={[-2, 1.5, -0.5]} size={[0.06, 1.14, 1.54]} color="#17132a" />
        <mesh position={[-1.965, 1.5, -0.5]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.4, 1]} />
          <meshBasicMaterial map={outside} />
        </mesh>
        <Box at={[-1.96, 1.5, -0.5]} size={[0.02, 1, 0.03]} color="#17132a" />
        <Box at={[-1.96, 1.5, -0.5]} size={[0.02, 0.03, 1.4]} color="#17132a" />
      </Pickable>

      <Calendar year={year} />
      {year >= 2015 && (
        <Pickable id="books" {...pick}>
          <EnglishBooks />
        </Pickable>
      )}
      {year >= 2017 && (
        <Pickable id="firstProject" {...pick}>
          <FirstProject />
        </Pickable>
      )}
      {year >= 2017 && year <= 2021 && <Backpack />}
      {year >= 2018 && year <= 2020 && (
        <Pickable id="server" {...pick}>
          <Server />
        </Pickable>
      )}
      {year >= 2020 && year <= 2021 && (
        <Pickable id="towers" {...pick}>
          <ClonedTowers />
        </Pickable>
      )}
      {year >= 2021 && year <= 2022 && (
        <Pickable id="notes" {...pick}>
          <StickyNotes />
        </Pickable>
      )}
      {year >= 2022 && year <= 2024 && (
        <Pickable id="boxes" {...pick}>
          <ShippingBoxes />
        </Pickable>
      )}
      {year >= 2023 && (
        <Pickable id="textbooks" {...pick}>
          <Textbooks />
        </Pickable>
      )}
      {year >= 2024 && (
        <Pickable id="laptop" {...pick}>
          <Laptop />
        </Pickable>
      )}
      {year >= 2022 && (
        <Pickable id="bike" {...pick}>
          <Bike />
        </Pickable>
      )}
      {year === THIS_YEAR && (
        <>
          <Pickable id="pipBoy" {...pick}>
            <PipBoy />
          </Pickable>
          <Pickable id="deck" {...pick}>
            <CommanderDeck />
          </Pickable>
        </>
      )}
    </>
  );
};

export default Room;
