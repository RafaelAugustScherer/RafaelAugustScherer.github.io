import { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { RoomContext } from './roomContext';
import { RoomBoundary } from './RoomBoundary';
import type { ScreenProjection } from './cssProjection';

const RoomScene = lazy(() => import('./RoomScene'));

type RoomView = 'screen' | 'room' | 'returning';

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

export const RoomStage = ({ hud, children }: { hud: ReactNode; children: ReactNode }) => {
  const { t } = useTranslation();
  const { discover } = useDiscoveries();
  const [view, setView] = useState<RoomView>('screen');
  const lens = useRef<HTMLDivElement>(null);
  const cameraLayer = useRef<HTMLDivElement>(null);
  const screenLayer = useRef<HTMLDivElement>(null);
  const projected = useRef(false);

  const stepAway = useCallback(() => {
    setView('room');
    discover('room');
  }, [discover]);

  const backAtScreen = useCallback(() => {
    projected.current = false;
    setView('screen');
    [lens, cameraLayer, screenLayer].forEach((layer) => layer.current?.removeAttribute('style'));
  }, []);

  const sitDown = useCallback(() => {
    if (projected.current) setView((now) => (now === 'room' ? 'returning' : now));
    else backAtScreen();
  }, [backAtScreen]);

  const project = useCallback((projection: ScreenProjection) => {
    if (!lens.current || !cameraLayer.current || !screenLayer.current) return;
    projected.current = true;
    lens.current.style.perspective = projection.perspective;
    cameraLayer.current.style.cssText = projection.cameraLayer;
    screenLayer.current.style.cssText = projection.screenLayer;
  }, []);

  const value = useMemo(() => ({ stepAway, sitDown }), [stepAway, sitDown]);
  const inRoom = view !== 'screen';

  return (
    <RoomContext.Provider value={value}>
      {inRoom && (
        <RoomBoundary onError={backAtScreen}>
          <Suspense fallback={null}>
            <RoomScene
              returning={view === 'returning'}
              onProject={project}
              onScreenClick={sitDown}
              onSeatedAtScreen={backAtScreen}
            />
          </Suspense>
        </RoomBoundary>
      )}
      <Lens ref={lens} $inRoom={inRoom} inert={inRoom}>
        <div ref={cameraLayer}>
          <div ref={screenLayer}>{children}</div>
        </div>
      </Lens>
      <Hud>
        {hud}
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
