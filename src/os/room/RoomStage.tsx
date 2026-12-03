import { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { RoomContext } from './roomContext';
import type { RoomView } from './roomContext';
import type { ScreenProjection } from './cssProjection';

const RoomScene = lazy(() => import('./RoomScene'));

const Lens = styled.div<{ $inRoom: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 1;
  overflow: ${({ $inRoom }) => ($inRoom ? 'hidden' : 'visible')};
  pointer-events: ${({ $inRoom }) => ($inRoom ? 'none' : 'auto')};
`;

const Hud = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2;
  pointer-events: none;
`;

const RoomBar = styled.div`
  position: absolute;
  top: 18px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 10px 8px 16px;
  background: rgba(5, 4, 10, 0.86);
  border: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-dim);
  pointer-events: auto;
  button {
    padding: 5px 12px;
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--cyan);
    border: 1px solid var(--cyan-dim);
    &:hover {
      background: var(--cyan);
      color: #04121a;
    }
  }
`;

export const RoomStage = ({ children }: { children: ReactNode }) => {
  const { t } = useTranslation();
  const { discover } = useDiscoveries();
  const [view, setView] = useState<RoomView>('screen');
  const [hud, setHud] = useState<HTMLElement | null>(null);
  const lens = useRef<HTMLDivElement>(null);
  const cameraLayer = useRef<HTMLDivElement>(null);
  const screenLayer = useRef<HTMLDivElement>(null);

  const stepAway = useCallback(() => {
    setView('room');
    discover('room');
  }, [discover]);

  const sitDown = useCallback(() => setView((now) => (now === 'room' ? 'returning' : now)), []);
  const project = useCallback((projection: ScreenProjection) => {
    if (!lens.current || !cameraLayer.current || !screenLayer.current) return;
    lens.current.style.perspective = projection.perspective;
    cameraLayer.current.style.cssText = projection.cameraLayer;
    screenLayer.current.style.cssText = projection.screenLayer;
  }, []);

  const onSeatedAtScreen = useCallback(() => {
    setView('screen');
    [lens, cameraLayer, screenLayer].forEach((layer) => layer.current?.removeAttribute('style'));
  }, []);

  const value = useMemo(() => ({ view, hud, stepAway, sitDown }), [view, hud, stepAway, sitDown]);
  const inRoom = view !== 'screen';

  return (
    <RoomContext.Provider value={value}>
      {inRoom && (
        <Suspense fallback={null}>
          <RoomScene
            returning={view === 'returning'}
            onProject={project}
            onScreenClick={sitDown}
            onSeatedAtScreen={onSeatedAtScreen}
          />
        </Suspense>
      )}
      <Lens ref={lens} $inRoom={inRoom} inert={inRoom}>
        <div ref={cameraLayer}>
          <div ref={screenLayer}>{children}</div>
        </div>
      </Lens>
      <Hud ref={setHud}>
        {view === 'room' && (
          <RoomBar>
            {t('os.room.hint')}
            <button onClick={sitDown}>{t('os.room.sitDown')}</button>
          </RoomBar>
        )}
      </Hud>
    </RoomContext.Provider>
  );
};
