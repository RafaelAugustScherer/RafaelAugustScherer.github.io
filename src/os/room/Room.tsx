import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { CanvasTexture, NearestFilter } from 'three';
import { DESK_TOP, SCREEN_CENTER, SCREEN_HEIGHT } from './layout';

type Triple = [number, number, number];

const BEZEL = 0.035;
const MONITOR_DEPTH = 0.38;

const Box = ({ at, size, color, glow }: { at: Triple; size: Triple; color: string; glow?: string }) => (
  <mesh position={at}>
    <boxGeometry args={size} />
    <meshLambertMaterial color={color} emissive={glow ?? '#000000'} />
  </mesh>
);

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

const Room = ({ onScreenClick }: { onScreenClick: () => void }) => {
  const { size } = useThree();
  const screenWidth = (SCREEN_HEIGHT * size.width) / size.height;
  const [screenX, screenY, screenZ] = SCREEN_CENTER.toArray();

  const sunset = useMemo(() => {
    const texture = new CanvasTexture(paintSunset());
    texture.magFilter = NearestFilter;
    return texture;
  }, []);
  useEffect(() => () => sunset.dispose(), [sunset]);

  const pointAtScreen = (pointing: boolean) => {
    document.body.style.cursor = pointing ? 'pointer' : '';
  };
  useEffect(() => () => pointAtScreen(false), []);

  return (
    <>
      <ambientLight color="#b9a8ff" intensity={1.5} />
      <pointLight color="#7ff3f3" intensity={2.4} decay={1.2} distance={4} position={[screenX, screenY + 0.1, screenZ + 0.7]} />
      <pointLight color="#ff5fd0" intensity={7} decay={1.2} distance={6} position={[-1.4, 1.6, -0.4]} />
      <pointLight color="#ffb340" intensity={6} decay={1.2} distance={6} position={[1.2, 2.3, 0.9]} />

      <Box at={[0, -0.05, 0]} size={[4.4, 0.1, 4.4]} color="#241d44" />
      <Box at={[0, 2.75, 0]} size={[4.4, 0.1, 4.4]} color="#17132a" />
      <Box at={[0, 1.35, -2.05]} size={[4.4, 2.8, 0.1]} color="#2a2350" />
      <Box at={[0, 1.35, 2.05]} size={[4.4, 2.8, 0.1]} color="#2a2350" />
      <Box at={[-2.05, 1.35, 0]} size={[0.1, 2.8, 4.4]} color="#2f2668" />
      <Box at={[2.05, 1.35, 0]} size={[0.1, 2.8, 4.4]} color="#2f2668" />
      <Box at={[0, 0.005, -0.6]} size={[2.2, 0.01, 1.6]} color="#3b3270" />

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
      <mesh
        position={[screenX, screenY, screenZ - 0.002]}
        onClick={(e) => {
          if (e.delta < 6) onScreenClick();
        }}
        onPointerOver={() => pointAtScreen(true)}
        onPointerOut={() => pointAtScreen(false)}
      >
        <planeGeometry args={[screenWidth, SCREEN_HEIGHT]} />
        <meshBasicMaterial color="#05040a" />
      </mesh>

      <Box at={[0, DESK_TOP + 0.012, -1.26]} size={[0.44, 0.024, 0.15]} color="#cfc8b4" />
      <Box at={[0.36, DESK_TOP + 0.014, -1.27]} size={[0.06, 0.028, 0.1]} color="#cfc8b4" />
      <Box at={[0.72, DESK_TOP + 0.05, -1.4]} size={[0.08, 0.1, 0.08]} color="#ff00ea" />

      <Box at={[0.66, 0.24, -1.6]} size={[0.2, 0.46, 0.46]} color="#cfc8b4" />
      <Box at={[0.66, 0.4, -1.366]} size={[0.012, 0.012, 0.004]} color="#92e42e" glow="#92e42e" />
      <Box at={[0.66, 0.3, -1.366]} size={[0.14, 0.03, 0.004]} color="#8a8474" />

      <Box at={[-2, 1.5, -0.5]} size={[0.06, 1.14, 1.54]} color="#17132a" />
      <mesh position={[-1.965, 1.5, -0.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.4, 1]} />
        <meshBasicMaterial map={sunset} />
      </mesh>
      <Box at={[-1.96, 1.5, -0.5]} size={[0.02, 1, 0.03]} color="#17132a" />
      <Box at={[-1.96, 1.5, -0.5]} size={[0.02, 0.03, 1.4]} color="#17132a" />
    </>
  );
};

export default Room;
