import type { ReactNode } from 'react';
import { Quaternion, Vector3 } from 'three';
import { useCanvasTexture } from './useCanvasTexture';
import type { Paint } from './useCanvasTexture';

export type RoomObjectId =
  | 'pipBoy'
  | 'deck'
  | 'bike'
  | 'window'
  | 'wasteland'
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

export type Triple = [number, number, number];

const UP = new Vector3(0, 1, 0);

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

interface TubeProps {
  from: Triple;
  to: Triple;
  radius: number;
  color: string;
  glow?: string;
}

export const Tube = ({ from, to, radius, color, glow }: TubeProps) => {
  const start = new Vector3(...from);
  const end = new Vector3(...to);
  const middle = start.clone().lerp(end, 0.5);
  const direction = end.clone().sub(start).normalize();

  return (
    <mesh position={middle} quaternion={new Quaternion().setFromUnitVectors(UP, direction)}>
      <cylinderGeometry args={[radius, radius, start.distanceTo(end), 10]} />
      <meshLambertMaterial color={color} emissive={glow ?? '#000000'} />
    </mesh>
  );
};

interface CableProps {
  points: Triple[];
  color: string;
  radius?: number;
}

export const Cable = ({ points, color, radius = 0.004 }: CableProps) => (
  <>
    {points.slice(1).map((point, index) => (
      <Tube key={index} from={points[index]} to={point} radius={radius} color={color} />
    ))}
  </>
);

interface PictureProps {
  at: Triple;
  size: [number, number];
  pixels: [number, number];
  paint: Paint;
  rotation?: Triple;
  glowing?: boolean;
}

export const Picture = ({ at, size, pixels, paint, rotation, glowing }: PictureProps) => {
  const [width, height] = pixels;
  const texture = useCanvasTexture(width, height, paint);

  return (
    <mesh position={at} rotation={rotation}>
      <planeGeometry args={size} />
      {glowing ? <meshBasicMaterial map={texture} /> : <meshLambertMaterial map={texture} />}
    </mesh>
  );
};
