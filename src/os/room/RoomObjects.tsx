import type { ReactNode } from 'react';
import { DESK_TOP } from './layout';

export type RoomObjectId =
  | 'pipBoy'
  | 'deck'
  | 'bike'
  | 'window'
  | 'tower'
  | 'books'
  | 'firstProject'
  | 'server'
  | 'towers'
  | 'notes'
  | 'boxes'
  | 'textbooks'
  | 'laptop';
export type PickableId = 'screen' | RoomObjectId;

type Triple = [number, number, number];

const WHEEL_RADIUS = 0.33;

export interface PickHandlers {
  onPick: (id: PickableId) => void;
  onPoint: (pointing: boolean) => void;
}

export const Pickable = ({ id, onPick, onPoint, children }: PickHandlers & { id: PickableId; children: ReactNode }) => (
  <group
    onClick={(e) => {
      e.stopPropagation();
      if (e.delta < 6) onPick(id);
    }}
    onPointerOver={(e) => {
      e.stopPropagation();
      onPoint(true);
    }}
    onPointerOut={() => onPoint(false)}
  >
    {children}
  </group>
);

interface BoxProps {
  at: Triple;
  size: Triple;
  color: string;
  glow?: string;
  rotation?: Triple;
}

export const Box = ({ at, size, color, glow, rotation }: BoxProps) => (
  <mesh position={at} rotation={rotation}>
    <boxGeometry args={size} />
    <meshLambertMaterial color={color} emissive={glow ?? '#000000'} />
  </mesh>
);

const Wheel = ({ at }: { at: Triple }) => (
  <mesh position={at} rotation={[0, Math.PI / 2, 0]}>
    <torusGeometry args={[WHEEL_RADIUS, 0.025, 6, 14]} />
    <meshLambertMaterial color="#17132a" />
  </mesh>
);

export const PipBoy = () => (
  <group position={[-0.58, DESK_TOP, -1.3]} rotation={[0, 0.5, 0]}>
    <Box at={[0, 0.045, 0]} size={[0.17, 0.09, 0.12]} color="#6b7a3a" />
    <Box at={[0, 0.05, 0.061]} size={[0.11, 0.06, 0.004]} color="#1d3a12" glow="#3fd24a" />
    <Box at={[0.07, 0.1, 0]} size={[0.02, 0.02, 0.02]} color="#b9a15a" />
    <Box at={[0, 0.02, -0.075]} size={[0.1, 0.04, 0.03]} color="#4a3626" />
  </group>
);

export const CommanderDeck = () => (
  <group position={[-0.3, DESK_TOP, -1.2]} rotation={[0, -0.25, 0]}>
    <Box at={[0, 0.025, 0]} size={[0.066, 0.05, 0.09]} color="#17132a" />
    <Box at={[0, 0.0515, 0]} size={[0.062, 0.003, 0.086]} color="#ffb340" />
    <Box at={[0.085, 0.002, 0.012]} size={[0.062, 0.003, 0.086]} color="#ff00ea" />
  </group>
);

export const Bike = () => (
  <group position={[1.82, 0, 0.35]} rotation={[0, 0, -0.12]}>
    <Wheel at={[0, WHEEL_RADIUS, -0.52]} />
    <Wheel at={[0, WHEEL_RADIUS, 0.52]} />
    <Box at={[0, 0.62, 0.02]} size={[0.03, 0.03, 0.62]} color="#01fbfb" />
    <Box at={[0, 0.48, -0.2]} size={[0.03, 0.03, 0.62]} color="#01fbfb" rotation={[0.72, 0, 0]} />
    <Box at={[0, 0.48, 0.3]} size={[0.03, 0.03, 0.56]} color="#01fbfb" rotation={[-0.9, 0, 0]} />
    <Box at={[0, 0.72, 0.32]} size={[0.03, 0.22, 0.03]} color="#cfc8b4" />
    <Box at={[0, 0.84, 0.3]} size={[0.07, 0.03, 0.2]} color="#17132a" />
    <Box at={[0, 0.78, -0.42]} size={[0.03, 0.34, 0.03]} color="#cfc8b4" />
    <Box at={[0, 0.95, -0.42]} size={[0.4, 0.03, 0.03]} color="#17132a" />
  </group>
);
