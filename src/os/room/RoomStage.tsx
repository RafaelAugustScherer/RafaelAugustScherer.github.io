import { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { useOS } from '../osContext';
import { PROJECT_PREFIX, projectById } from '../../data/projects';
import { THIS_YEAR, yearKey } from '../era';
import { forgetFallout, hasFallout, rememberFallout } from '../fallout';
import { RoomContext } from './roomContext';
import { RoomBoundary } from './RoomBoundary';
import Blast from './Blast';
import { useBlast, useTremor } from './useBlast';
import type { ScreenProjection } from './cssProjection';
import type { PickableId } from './RoomObjects';

const RoomScene = lazy(() => import('./RoomScene'));

type RoomView = 'screen' | 'room' | 'returning';

const Stage = styled.div`
  position: fixed;
  inset: 0;
`;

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
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 14px;
  width: max-content;
  max-width: calc(100vw - 32px);
  padding: 8px 10px 8px 16px;
  background: rgba(5, 4, 10, 0.86);
  border: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-dim);
  pointer-events: auto;
  p {
    flex-basis: 100%;
    margin: 0;
    text-align: center;
  }
  strong {
    color: var(--amber);
  }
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
  const { open, reboot } = useOS();
  const [view, setView] = useState<RoomView>('screen');
  const [year, setYear] = useState(THIS_YEAR);
  const stage = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const cameraLayer = useRef<HTMLDivElement>(null);
  const screenLayer = useRef<HTMLDivElement>(null);
  const projected = useRef(false);
  const rebootOnceSeated = useRef(false);

  const stepAway = useCallback(
    (yearOnScreen: number) => {
      setYear(yearOnScreen);
      setView('room');
      discover(yearOnScreen === THIS_YEAR ? 'room' : 'pastRoom');
    },
    [discover]
  );

  const backAtScreen = useCallback(() => {
    projected.current = false;
    setView('screen');
    [lens, cameraLayer, screenLayer].forEach((layer) => layer.current?.removeAttribute('style'));
    rebootOnceSeated.current = false;
  }, []);

  const onSeatedAtScreen = useCallback(() => {
    const rebooting = rebootOnceSeated.current;
    backAtScreen();
    if (rebooting) reboot();
  }, [backAtScreen, reboot]);

  const sitDown = useCallback(() => {
    if (projected.current) setView((now) => (now === 'room' ? 'returning' : now));
    else backAtScreen();
  }, [backAtScreen]);

  const showProject = useCallback(
    (projectId: string) => {
      const shown = projectById(t, projectId);
      if (shown) open('browser', { url: `${PROJECT_PREFIX}${shown.id}` }, shown.name);
      sitDown();
    },
    [open, sitDown, t]
  );

  const pick = useCallback(
    (id: PickableId) => {
      if (view !== 'room') return;
      if (id === 'screen') {
        sitDown();
        return;
      }
      discover(id);
      if (id === 'pipBoy') showProject('timer');
      if (id === 'deck') showProject('commander-playtester');
      if (id === 'tower') {
        rebootOnceSeated.current = true;
        sitDown();
      }
    },
    [view, discover, sitDown, showProject]
  );

  const project = useCallback((projection: ScreenProjection) => {
    if (!lens.current || !cameraLayer.current || !screenLayer.current) return;
    projected.current = true;
    lens.current.style.perspective = projection.perspective;
    cameraLayer.current.style.cssText = projection.cameraLayer;
    screenLayer.current.style.cssText = projection.screenLayer;
  }, []);

  const [fallout, setFallout] = useState(hasFallout);
  const spreadFallout = useCallback(() => {
    rememberFallout();
    setFallout(true);
  }, []);
  const clearFallout = useCallback(() => {
    forgetFallout();
    setFallout(false);
  }, []);
  const onBlastSettled = useCallback(() => discover('detonation'), [discover]);
  const { phase, detonate } = useBlast(stage, spreadFallout, onBlastSettled);
  useTremor(stage);

  const inRoom = view !== 'screen';
  const value = useMemo(
    () => ({ stepAway, detonate, fallout, clearFallout }),
    [stepAway, detonate, fallout, clearFallout]
  );

  return (
    <RoomContext.Provider value={value}>
      <Stage ref={stage}>
        {inRoom && (
          <RoomBoundary onError={backAtScreen}>
            <Suspense fallback={null}>
              <RoomScene
                year={year}
                fallout={fallout}
                blasting={phase === 'rumble'}
                returning={view === 'returning'}
                onProject={project}
                onPick={pick}
                onSeatedAtScreen={onSeatedAtScreen}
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
              {year !== THIS_YEAR && (
                <p>
                  <strong>{year}</strong> {t(`os.years.${yearKey(year)}`)}
                </p>
              )}
              {t('os.room.hint')}
              <button onClick={sitDown}>{t('os.room.sitDown')}</button>
            </RoomBar>
          )}
        </Hud>
      </Stage>
      <Blast phase={phase} />
    </RoomContext.Provider>
  );
};
