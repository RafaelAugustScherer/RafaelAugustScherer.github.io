import { Matrix4, Quaternion, Vector3 } from 'three';
import type { Camera } from 'three';
import { SCREEN_CENTER, SCREEN_HEIGHT } from './layout';

export interface ScreenProjection {
  perspective: string;
  cameraLayer: string;
  screenLayer: string;
}

const NO_ROTATION = new Quaternion();
const screenToWorld = new Matrix4();
const pixelScale = new Vector3();

const clean = (value: number) => (Math.abs(value) < 1e-10 ? 0 : value);

const cameraCssMatrix = (worldToCamera: Matrix4): string => {
  const e = worldToCamera.elements;
  const flipped = [e[0], -e[1], e[2], e[3], e[4], -e[5], e[6], e[7], e[8], -e[9], e[10], e[11], e[12], -e[13], e[14], e[15]];
  return `matrix3d(${flipped.map(clean).join(',')})`;
};

const objectCssMatrix = (objectToWorld: Matrix4): string => {
  const e = objectToWorld.elements;
  const flipped = [e[0], e[1], e[2], e[3], -e[4], -e[5], -e[6], -e[7], e[8], e[9], e[10], e[11], e[12], e[13], e[14], e[15]];
  return `translate(-50%,-50%)matrix3d(${flipped.map(clean).join(',')})`;
};

export const projectScreen = (camera: Camera, width: number, height: number): ScreenProjection => {
  const focalLength = (camera.projectionMatrix.elements[5] * height) / 2;
  const metersPerPixel = SCREEN_HEIGHT / height;
  screenToWorld.compose(SCREEN_CENTER, NO_ROTATION, pixelScale.setScalar(metersPerPixel));

  return {
    perspective: `${focalLength}px`,
    cameraLayer: `width:100%;height:100%;transform-style:preserve-3d;transform:translateZ(${focalLength}px)${cameraCssMatrix(camera.matrixWorldInverse)}translate(${width / 2}px,${height / 2}px)`,
    screenLayer: `position:absolute;top:0;left:0;width:${width}px;height:${height}px;backface-visibility:hidden;transform:${objectCssMatrix(screenToWorld)}`,
  };
};
