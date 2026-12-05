import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { nestingDepth } from '../nesting';
import { WORKER_URL } from '../storage';
import { CursorsContext, PresenceContext } from './presenceContext';
import type { Cursor } from './presenceContext';
import { SHARED_ACTIONS } from './protocol';
import type { ClientMessage, ServerMessage, SharedAction, Visitor } from './protocol';
import { visitorName } from './visitorName';

const RETRY_MS = 5000;
const CURSOR_EVERY_MS = 100;
const CURSOR_STALE_MS = 10000;
const PRUNE_EVERY_MS = 2000;

type Cursors = Record<string, Cursor>;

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
  if (message.type === 'left') {
    return Object.fromEntries(Object.entries(cursors).filter(([id]) => id !== message.id));
  }
  return cursors;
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
  const socket = useRef<WebSocket | null>(null);
  const knownFound = useRef(found);
  const cursorSentAt = useRef(0);
  const hasCompany = others.length > 0;

  useEffect(() => {
    if (!lobbyUrl) return;
    let retry: number | undefined;
    let leaving = false;

    const onMessage = (event: MessageEvent<string>) => {
      const message = JSON.parse(event.data) as ServerMessage;
      setOthers((all) => othersAfter(all, message));
      setCursors((all) => cursorsAfter(all, message));
      const action = heardIn(message);
      if (action) setHeard(action);
    };

    const connect = () => {
      const lobby = new WebSocket(lobbyUrl);
      socket.current = lobby;
      lobby.onmessage = onMessage;
      lobby.onclose = () => {
        setOthers([]);
        setCursors({});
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
  }, []);

  useEffect(() => {
    const justFound = found.filter((id) => !knownFound.current.includes(id));
    knownFound.current = found;
    if (socket.current?.readyState !== WebSocket.OPEN) return;
    for (const action of SHARED_ACTIONS) {
      if (justFound.includes(action)) {
        socket.current.send(JSON.stringify({ type: 'did', action } satisfies ClientMessage));
      }
    }
  }, [found]);

  const moveCursor = useCallback(
    (x: number, y: number) => {
      const now = performance.now();
      const tooSoon = now - cursorSentAt.current < CURSOR_EVERY_MS;
      if (!hasCompany || tooSoon || socket.current?.readyState !== WebSocket.OPEN) return;
      cursorSentAt.current = now;
      socket.current.send(JSON.stringify({ type: 'cursor', x, y } satisfies ClientMessage));
    },
    [hasCompany]
  );

  const presence = useMemo(() => ({ others, heard }), [others, heard]);
  const live = useMemo(() => ({ cursors, moveCursor }), [cursors, moveCursor]);

  return (
    <PresenceContext.Provider value={presence}>
      <CursorsContext.Provider value={live}>{children}</CursorsContext.Provider>
    </PresenceContext.Provider>
  );
};
