import { useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { YEARS, eraOf, readYear, recordsUntil, rememberYear, yearKey } from '../era';
import { useRoom } from '../room/roomContext';

const Screen = styled.div`
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  background: #0000a8;
  font-family: var(--mono);
  font-size: 14px;
  line-height: 1.9;
  color: #c8c8c8;
  h1 {
    margin: 0;
    padding: 4px 0;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-align: center;
    text-transform: uppercase;
    background: #00a8a8;
    color: #000;
  }
  button {
    padding: 0 8px;
    font: inherit;
    color: #ffff54;
    &:hover,
    &:focus-visible {
      background: #c8c8c8;
      color: #0000a8;
    }
  }
`;

const Fields = styled.dl`
  flex: 1;
  display: grid;
  grid-template-columns: max-content 1fr;
  align-content: start;
  gap: 2px 32px;
  margin: 0;
  padding: clamp(20px, 5vw, 48px);
  dd {
    margin: 0;
    color: #fff;
  }
`;

const Stop = styled.span<{ $current: boolean }>`
  margin-right: 12px;
  color: ${({ $current }) => ($current ? '#ffff54' : '#8a8ad8')};
`;

const Keys = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 4px 24px;
  padding: 10px clamp(20px, 5vw, 48px);
  border-top: 1px solid #c8c8c8;
`;

const BiosScreen = ({ onExit }: { onExit: () => void }) => {
  const { t } = useTranslation();
  const { discover } = useDiscoveries();
  const { clearFallout } = useRoom();
  const [year, setYear] = useState(readYear);

  useEffect(() => {
    discover('bios');
  }, [discover]);

  const earlier = useCallback(() => setYear((now) => YEARS[Math.max(0, YEARS.indexOf(now) - 1)]), []);
  const later = useCallback(() => setYear((now) => YEARS[Math.min(YEARS.length - 1, YEARS.indexOf(now) + 1)]), []);
  const save = useCallback(() => {
    if (year !== readYear()) clearFallout();
    rememberYear(year);
    onExit();
  }, [year, onExit, clearFallout]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') earlier();
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') later();
      if (e.key === 'Escape') onExit();
      if (e.key === 'F10') {
        e.preventDefault();
        save();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [earlier, later, save, onExit]);

  return (
    <Screen>
      <h1>{t('os.bios.title')}</h1>
      <Fields>
        <dt>{t('os.bios.year')}</dt>
        <dd>
          <button onClick={earlier} aria-label={t('os.bios.earlier')} autoFocus>
            ◄
          </button>
          <span aria-live="polite"> {year} </span>
          <button onClick={later} aria-label={t('os.bios.later')}>
            ►
          </button>
        </dd>
        <dt>{t('os.bios.stops')}</dt>
        <dd>
          {YEARS.map((stop) => (
            <Stop key={stop} $current={stop === year} aria-current={stop === year}>
              {stop === year ? `[${stop}]` : stop}
            </Stop>
          ))}
        </dd>
        <dt>{t('os.bios.changed')}</dt>
        <dd>{t(`os.years.${yearKey(year)}`)}</dd>
        <dt>{t('os.bios.records')}</dt>
        <dd>{recordsUntil(year).length}</dd>
        <dt>{t('os.bios.boots')}</dt>
        <dd>{t(`os.bios.eras.${eraOf(year)}`)}</dd>
      </Fields>
      <Keys>
        <span>{t('os.bios.change')}</span>
        <button onClick={save}>{t('os.bios.save')}</button>
        <button onClick={onExit}>{t('os.bios.exit')}</button>
      </Keys>
    </Screen>
  );
};

export default BiosScreen;
