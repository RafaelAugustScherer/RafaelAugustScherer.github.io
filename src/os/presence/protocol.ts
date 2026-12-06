export const MAX_SHAPES = 64;

export const SHARED_ACTIONS = ['wipe', 'sketch', 'bottom', 'bios', 'room', 'detonation'] as const;

export type SharedAction = (typeof SHARED_ACTIONS)[number];

export type Shape =
  | { kind: 'point'; x: number; y: number }
  | { kind: 'line'; x1: number; y1: number; x2: number; y2: number }
  | { kind: 'circle'; cx: number; cy: number; r: number };

export interface Visitor {
  id: string;
  name: string;
}

export interface PastAction {
  name: string;
  action: SharedAction;
}

export type ClientMessage =
  | { type: 'did'; action: SharedAction }
  | { type: 'cursor'; x: number; y: number }
  | { type: 'sketch'; shapes: Shape[] };

export type ServerMessage =
  | { type: 'welcome'; visitors: Visitor[]; recent: PastAction[] }
  | { type: 'joined'; visitor: Visitor }
  | { type: 'left'; id: string }
  | { type: 'did'; past: PastAction }
  | { type: 'cursor'; id: string; x: number; y: number }
  | { type: 'sketch'; id: string; shapes: Shape[] };
