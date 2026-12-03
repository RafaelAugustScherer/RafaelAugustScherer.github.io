import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, Vector3 } from 'three';
import { projectScreen } from './cssProjection';
import type { ScreenProjection } from './cssProjection';
import { FOV, SCREEN_CENTER, SCREEN_HEIGHT, SEAT } from './layout';

const TRAVEL_SECONDS = 2.6;
const LOOK_SPEED = 0.004;
const MAX_YAW = 2.5;
const MAX_PITCH = 0.55;
const SEAT_PITCH = Math.atan2(SCREEN_CENTER.y - SEAT.y, SEAT.z - SCREEN_CENTER.z);
const FILL_DISTANCE = SCREEN_HEIGHT / 2 / Math.tan(MathUtils.degToRad(FOV / 2));
const AT_SCREEN = SCREEN_CENTER.clone().add(new Vector3(0, 0, FILL_DISTANCE));

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export interface CameraRigProps {
  returning: boolean;
  onProject: (projection: ScreenProjection) => void;
  onSeatedAtScreen: () => void;
}

const CameraRig = ({ returning, onProject, onSeatedAtScreen }: CameraRigProps) => {
  const { camera, size, gl } = useThree();
  const travel = useRef(0);
  const look = useRef({ yaw: 0, pitch: 0 });

  useEffect(() => {
    const canvas = gl.domElement;
    let dragging = false;
    const onDown = () => {
      dragging = true;
    };
    const onUp = () => {
      dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      look.current.yaw = MathUtils.clamp(look.current.yaw + e.movementX * LOOK_SPEED, -MAX_YAW, MAX_YAW);
      look.current.pitch = MathUtils.clamp(look.current.pitch + e.movementY * LOOK_SPEED, -MAX_PITCH, MAX_PITCH);
    };
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove);
    return () => {
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
    };
  }, [gl]);

  useFrame((_, delta) => {
    const step = prefersReducedMotion() ? 1 : delta / TRAVEL_SECONDS;
    travel.current = MathUtils.clamp(travel.current + (returning ? -step : step), 0, 1);
    const eased = MathUtils.smootherstep(travel.current, 0, 1);

    camera.position.lerpVectors(AT_SCREEN, SEAT, eased);
    camera.rotation.set((SEAT_PITCH + look.current.pitch) * eased, look.current.yaw * eased, 0, 'YXZ');
    camera.updateMatrixWorld();
    onProject(projectScreen(camera, size.width, size.height));

    if (returning && travel.current === 0) onSeatedAtScreen();
  });

  return null;
};

export default CameraRig;
