import { DurableObject } from 'cloudflare:workers';
import { isVisitorName } from '../../src/os/presence/names';
import { MAX_SHAPES, SHARED_ACTIONS } from '../../src/os/presence/protocol';
import type {
  ClientMessage,
  PastAction,
  ServerMessage,
  Shape,
  SharedAction,
  Visitor,
} from '../../src/os/presence/protocol';

const MAX_VISITORS = 64;
const KEPT_ACTIONS = 20;
const MAX_MESSAGE = 16384;
const MAX_PER_SECOND = 30;
const MAX_RADIUS = 4;

interface Seat extends Visitor {
  reported: SharedAction[];
}

const seatOf = (socket: WebSocket) => socket.deserializeAttachment() as Seat;

const visitorOf = (socket: WebSocket): Visitor => {
  const { id, name } = seatOf(socket);
  return { id, name };
};

const send = (socket: WebSocket, message: ServerMessage) => {
  try {
    socket.send(JSON.stringify(message));
  } catch {
    // ignore: the socket is already closing
  }
};

const onDesktop = (position: unknown): position is number =>
  typeof position === 'number' && position >= 0 && position <= 1;

const shapeIn = (raw: unknown): Shape | undefined => {
  const { kind, x, y, x1, y1, x2, y2, cx, cy, r } = raw as Record<string, unknown>;
  if (kind === 'point' && onDesktop(x) && onDesktop(y)) return { kind, x, y };
  if (kind === 'line' && onDesktop(x1) && onDesktop(y1) && onDesktop(x2) && onDesktop(y2)) {
    return { kind, x1, y1, x2, y2 };
  }
  if (kind === 'circle' && onDesktop(cx) && onDesktop(cy) && typeof r === 'number' && r >= 0 && r <= MAX_RADIUS) {
    return { kind, cx, cy, r };
  }
  return undefined;
};

const clientMessageIn = (raw: string): ClientMessage | undefined => {
  try {
    const { type, action, x, y, shapes } = JSON.parse(raw) as Record<string, unknown>;
    const known = SHARED_ACTIONS.find((shared) => shared === action);
    if (type === 'did' && known) return { type, action: known };
    if (type === 'cursor' && onDesktop(x) && onDesktop(y)) return { type, x, y };
    if (type === 'sketch' && Array.isArray(shapes) && shapes.length <= MAX_SHAPES) {
      return { type, shapes: shapes.flatMap((shape) => shapeIn(shape) ?? []) };
    }
    return undefined;
  } catch {
    return undefined;
  }
};

export class Lobby extends DurableObject {
  private traffic = new WeakMap<WebSocket, { second: number; messages: number }>();

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('upgrade') !== 'websocket') return new Response('expected websocket', { status: 426 });
    const name = new URL(request.url).searchParams.get('name') ?? '';
    if (!isVisitorName(name)) return new Response('invalid name', { status: 400 });
    const recent = (await this.ctx.storage.get<PastAction[]>('recent')) ?? [];
    const others = this.ctx.getWebSockets();
    if (others.length >= MAX_VISITORS) return new Response('lobby is full', { status: 503 });

    const pair = new WebSocketPair();
    const visitor: Visitor = { id: crypto.randomUUID(), name };
    this.ctx.acceptWebSocket(pair[1]);
    pair[1].serializeAttachment({ ...visitor, reported: [] } satisfies Seat);
    send(pair[1], { type: 'welcome', visitors: others.map(visitorOf), recent });
    others.forEach((socket) => send(socket, { type: 'joined', visitor }));
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  async webSocketMessage(socket: WebSocket, raw: string | ArrayBuffer) {
    if (this.isFlooding(socket)) {
      socket.close(1008, 'too many messages');
      return;
    }
    if (typeof raw !== 'string' || raw.length > MAX_MESSAGE) return;
    const message = clientMessageIn(raw);
    if (!message) return;
    const visitor = seatOf(socket);
    if (message.type === 'cursor') {
      this.tellOthers(socket, { type: 'cursor', id: visitor.id, x: message.x, y: message.y });
      return;
    }
    if (message.type === 'sketch') {
      this.tellOthers(socket, { type: 'sketch', id: visitor.id, shapes: message.shapes });
      return;
    }
    if (visitor.reported.includes(message.action)) return;
    socket.serializeAttachment({ ...visitor, reported: [...visitor.reported, message.action] } satisfies Seat);
    const past: PastAction = { name: visitor.name, action: message.action };
    const recent = (await this.ctx.storage.get<PastAction[]>('recent')) ?? [];
    await this.ctx.storage.put('recent', [...recent, past].slice(-KEPT_ACTIONS));
    this.tellOthers(socket, { type: 'did', past });
  }

  webSocketClose(socket: WebSocket) {
    this.tellOthers(socket, { type: 'left', id: visitorOf(socket).id });
  }

  webSocketError(socket: WebSocket) {
    this.tellOthers(socket, { type: 'left', id: visitorOf(socket).id });
  }

  private isFlooding(socket: WebSocket): boolean {
    const second = Math.floor(Date.now() / 1000);
    const seen = this.traffic.get(socket);
    const messages = seen?.second === second ? seen.messages + 1 : 1;
    this.traffic.set(socket, { second, messages });
    return messages > MAX_PER_SECOND;
  }

  private tellOthers(from: WebSocket, message: ServerMessage) {
    this.ctx
      .getWebSockets()
      .filter((socket) => socket !== from)
      .forEach((socket) => send(socket, message));
  }
}
