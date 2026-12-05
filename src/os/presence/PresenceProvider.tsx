import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { nestingDepth } from '../nesting';
import { WORKER_URL } from '../storage';
import { PresenceContext } from './presenceContext';
import { SHARED_ACTIONS } from './protocol';
import type { ClientMessage, ServerMessage, SharedAction, Visitor } from './protocol';
import { visitorName } from './visitorName';

const RETRY_MS = 5000;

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

const heardIn = (message: ServerMessage): SharedAction | undefined => {
  if (message.type === 'did') return message.past.action;
  if (message.type === 'welcome') return message.recent.findLast((past) => past.name !== visitorName)?.action;
  return undefined;
};

export const PresenceProvider = ({ children }: { children: ReactNode }) => {
  const { found } = useDiscoveries();
  const [others, setOthers] = useState<Visitor[]>([]);
  const [heard, setHeard] = useState<SharedAction | null>(null);
  const socket = useRef<WebSocket | null>(null);
  const knownFound = useRef(found);

  useEffect(() => {
    if (!lobbyUrl) return;
    let retry: number | undefined;
    let leaving = false;

    const onMessage = (event: MessageEvent<string>) => {
      const message = JSON.parse(event.data) as ServerMessage;
      setOthers((all) => othersAfter(all, message));
      const action = heardIn(message);
      if (action) setHeard(action);
    };

    const connect = () => {
      const lobby = new WebSocket(lobbyUrl);
      socket.current = lobby;
      lobby.onmessage = onMessage;
      lobby.onclose = () => {
        setOthers([]);
        if (!leaving) retry = window.setTimeout(connect, RETRY_MS);
      };
    };
    connect();

    return () => {
      leaving = true;
      window.clearTimeout(retry);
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

  const value = useMemo(() => ({ others, heard }), [others, heard]);

  return <PresenceContext.Provider value={value}>{children}</PresenceContext.Provider>;
};
