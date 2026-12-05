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

export interface ClientMessage {
  type: 'did';
  action: SharedAction;
}

export type ServerMessage =
  | { type: 'welcome'; visitors: Visitor[]; recent: PastAction[] }
  | { type: 'joined'; visitor: Visitor }
  | { type: 'left'; id: string }
  | { type: 'did'; past: PastAction };
