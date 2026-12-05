import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { MousePointer2 } from 'lucide-react';
import { useCursors, useLobbyActions, usePresence } from './presenceContext';

const Layer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 150;
  overflow: hidden;
  pointer-events: none;
`;

const Ghost = styled.div`
  position: absolute;
  display: flex;
  align-items: flex-start;
  color: var(--magenta);
  transition: left 120ms linear, top 120ms linear;
  filter: drop-shadow(0 0 6px rgba(255, 0, 234, 0.6));
  span {
    margin: 12px 0 0 -2px;
    padding: 1px 6px;
    font-family: var(--mono);
    font-size: 10px;
    white-space: nowrap;
    color: #14061a;
    background: var(--magenta);
  }
`;

const Visitors = () => {
  const { others } = usePresence();
  const cursors = useCursors();
  const { moveCursor } = useLobbyActions();
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const rect = layer.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) moveCursor(x, y);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [moveCursor]);

  return (
    <Layer ref={layer} aria-hidden>
      {others.map((visitor) => {
        const cursor = cursors[visitor.id];
        if (!cursor) return null;
        return (
          <Ghost key={visitor.id} style={{ left: `${cursor.x * 100}%`, top: `${cursor.y * 100}%` }}>
            <MousePointer2 size={16} fill="currentColor" />
            <span>{visitor.name}</span>
          </Ghost>
        );
      })}
    </Layer>
  );
};

export default Visitors;
