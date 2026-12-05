export const SHARED_ACTIONS = ['wipe', 'sketch', 'bottom', 'bios', 'room'] as const;

export type SharedAction = (typeof SHARED_ACTIONS)[number];

export interface Visitor {
  id: string;
  name: string;
}

export interface PastAction {
  name: string;
  action: SharedAction;
}

export type ClientMessage = { type: 'did'; action: SharedAction } | { type: 'cursor'; x: number; y: number };

export type ServerMessage =
  | { type: 'welcome'; visitors: Visitor[]; recent: PastAction[] }
  | { type: 'joined'; visitor: Visitor }
  | { type: 'left'; id: string }
  | { type: 'did'; past: PastAction }
  | { type: 'cursor'; id: string; x: number; y: number };
