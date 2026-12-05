import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { nestingDepth } from '../nesting';
import { WORKER_URL } from '../storage';
import { LiveContext, PresenceContext } from './presenceContext';
import type { Cursor } from './presenceContext';
import { MAX_SHAPES, SHARED_ACTIONS } from './protocol';
import type { ClientMessage, ServerMessage, Shape, SharedAction, Visitor } from './protocol';
import { visitorName } from './visitorName';

const RETRY_MS = 5000;
const CURSOR_EVERY_MS = 100;
const CURSOR_STALE_MS = 10000;
const PRUNE_EVERY_MS = 2000;

type Cursors = Record<string, Cursor>;
type Sketches = Record<string, Shape[]>;

const without = <Value,>(byVisitor: Record<string, Value>, gone: string): Record<string, Value> =>
  Object.fromEntries(Object.entries(byVisitor).filter(([id]) => id !== gone));

const lobbyUrl =
  WORKER_URL && nestingDepth() === 0
    ? `${WORKER_URL.replace(/^http/, 'ws')}/lobby?name=${visitorName}`
    : undefined;

const othersAfter = (others: Visitor[], message: ServerMessage): Visitor[] => {
  if (message.type === 'welcome') return message.visitors;
  if (message.type === 'joined') return [...others, message.visitor];
  if (message.type === 'left') return others.filter((visitor) => visitor.id !== message.id);
  return others;
};

const cursorsAfter = (cursors: Cursors, message: ServerMessage): Cursors => {
  if (message.type === 'welcome') return {};
  if (message.type === 'cursor') return { ...cursors, [message.id]: { x: message.x, y: message.y, at: Date.now() } };
  if (message.type === 'left') return without(cursors, message.id);
  return cursors;
};

const sketchesAfter = (sketches: Sketches, message: ServerMessage): Sketches => {
  if (message.type === 'welcome') return {};
  if (message.type === 'sketch') return { ...sketches, [message.id]: message.shapes };
  if (message.type === 'left') return without(sketches, message.id);
  return sketches;
};

const withoutStale = (cursors: Cursors): Cursors => {
  const fresh = Object.entries(cursors).filter(([, cursor]) => Date.now() - cursor.at < CURSOR_STALE_MS);
  return fresh.length === Object.keys(cursors).length ? cursors : Object.fromEntries(fresh);
};

const heardIn = (message: ServerMessage): SharedAction | undefined => {
  if (message.type === 'did') return message.past.action;
  if (message.type === 'welcome') return message.recent.findLast((past) => past.name !== visitorName)?.action;
  return undefined;
};

export const PresenceProvider = ({ children }: { children: ReactNode }) => {
  const { found } = useDiscoveries();
  const [others, setOthers] = useState<Visitor[]>([]);
  const [heard, setHeard] = useState<SharedAction | null>(null);
  const [cursors, setCursors] = useState<Cursors>({});
  const [sketches, setSketches] = useState<Sketches>({});
  const socket = useRef<WebSocket | null>(null);
  const knownFound = useRef(found);
  const cursorSentAt = useRef(0);
  const ownSketch = useRef<Shape[]>([]);
  const hasCompany = others.length > 0;

  const send = useCallback((message: ClientMessage) => {
    if (socket.current?.readyState === WebSocket.OPEN) socket.current.send(JSON.stringify(message));
  }, []);

  useEffect(() => {
    if (!lobbyUrl) return;
    let retry: number | undefined;
    let leaving = false;

    const onMessage = (event: MessageEvent<string>) => {
      const message = JSON.parse(event.data) as ServerMessage;
      setOthers((all) => othersAfter(all, message));
      setCursors((all) => cursorsAfter(all, message));
      setSketches((all) => sketchesAfter(all, message));
      const action = heardIn(message);
      if (action) setHeard(action);
      const someoneNew = message.type === 'welcome' || message.type === 'joined';
      if (someoneNew && ownSketch.current.length) send({ type: 'sketch', shapes: ownSketch.current });
    };

    const connect = () => {
      const lobby = new WebSocket(lobbyUrl);
      socket.current = lobby;
      lobby.onmessage = onMessage;
      lobby.onclose = () => {
        setOthers([]);
        setCursors({});
        setSketches({});
        if (!leaving) retry = window.setTimeout(connect, RETRY_MS);
      };
    };
    connect();
    const prune = window.setInterval(() => setCursors(withoutStale), PRUNE_EVERY_MS);

    return () => {
      leaving = true;
      window.clearTimeout(retry);
      window.clearInterval(prune);
      socket.current?.close();
    };
  }, [send]);

  useEffect(() => {
    const justFound = found.filter((id) => !knownFound.current.includes(id));
    knownFound.current = found;
    for (const action of SHARED_ACTIONS) {
      if (justFound.includes(action)) send({ type: 'did', action });
    }
  }, [found, send]);

  const moveCursor = useCallback(
    (x: number, y: number) => {
      const now = performance.now();
      if (!hasCompany || now - cursorSentAt.current < CURSOR_EVERY_MS) return;
      cursorSentAt.current = now;
      send({ type: 'cursor', x, y });
    },
    [hasCompany, send]
  );

  const shareSketch = useCallback(
    (shapes: Shape[]) => {
      ownSketch.current = shapes.slice(-MAX_SHAPES);
      send({ type: 'sketch', shapes: ownSketch.current });
    },
    [send]
  );

  const presence = useMemo(() => ({ others, heard }), [others, heard]);
  const live = useMemo(
    () => ({ cursors, sketches, moveCursor, shareSketch }),
    [cursors, sketches, moveCursor, shareSketch]
  );

  return (
    <PresenceContext.Provider value={presence}>
      <LiveContext.Provider value={live}>{children}</LiveContext.Provider>
    </PresenceContext.Provider>
  );
};
