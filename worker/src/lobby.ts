import { DurableObject } from 'cloudflare:workers';
import { isVisitorName } from '../../src/os/presence/names';
import { SHARED_ACTIONS } from '../../src/os/presence/protocol';
import type { ClientMessage, PastAction, ServerMessage, Visitor } from '../../src/os/presence/protocol';

const MAX_VISITORS = 64;
const KEPT_ACTIONS = 20;
const MAX_MESSAGE = 512;

const visitorOf = (socket: WebSocket) => socket.deserializeAttachment() as Visitor;

const send = (socket: WebSocket, message: ServerMessage) => {
  try {
    socket.send(JSON.stringify(message));
  } catch {
    // ignore: the socket is already closing
  }
};

const onDesktop = (position: unknown): position is number =>
  typeof position === 'number' && position >= 0 && position <= 1;

const clientMessageIn = (raw: string): ClientMessage | undefined => {
  try {
    const { type, action, x, y } = JSON.parse(raw) as Record<string, unknown>;
    const known = SHARED_ACTIONS.find((shared) => shared === action);
    if (type === 'did' && known) return { type, action: known };
    if (type === 'cursor' && onDesktop(x) && onDesktop(y)) return { type, x, y };
    return undefined;
  } catch {
    return undefined;
  }
};

export class Lobby extends DurableObject {
  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('upgrade') !== 'websocket') return new Response('expected websocket', { status: 426 });
    const name = new URL(request.url).searchParams.get('name') ?? '';
    if (!isVisitorName(name)) return new Response('invalid name', { status: 400 });
    const others = this.ctx.getWebSockets();
    if (others.length >= MAX_VISITORS) return new Response('lobby is full', { status: 503 });

    const recent = (await this.ctx.storage.get<PastAction[]>('recent')) ?? [];
    const pair = new WebSocketPair();
    const visitor: Visitor = { id: crypto.randomUUID(), name };
    this.ctx.acceptWebSocket(pair[1]);
    pair[1].serializeAttachment(visitor);
    send(pair[1], { type: 'welcome', visitors: others.map(visitorOf), recent });
    others.forEach((socket) => send(socket, { type: 'joined', visitor }));
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  async webSocketMessage(socket: WebSocket, raw: string | ArrayBuffer) {
    if (typeof raw !== 'string' || raw.length > MAX_MESSAGE) return;
    const message = clientMessageIn(raw);
    if (!message) return;
    const visitor = visitorOf(socket);
    if (message.type === 'cursor') {
      this.tellOthers(socket, { type: 'cursor', id: visitor.id, x: message.x, y: message.y });
      return;
    }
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

  private tellOthers(from: WebSocket, message: ServerMessage) {
    this.ctx
      .getWebSockets()
      .filter((socket) => socket !== from)
      .forEach((socket) => send(socket, message));
  }
}
