import { Vector3 } from 'three';
import type { Triple } from './RoomObjects';

export const FOV = 50;
export const SCREEN_HEIGHT = 0.32;
export const SCREEN_CENTER = new Vector3(0, 1.12, -1.5);
export const SEAT = new Vector3(0, 1.28, -0.3);
export const DESK_TOP = 0.76;
export const FACE_UP: Triple = [-Math.PI / 2, 0, 0];
