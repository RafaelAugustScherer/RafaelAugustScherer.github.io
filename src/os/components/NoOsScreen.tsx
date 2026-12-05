import { useEffect } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { readYear } from '../era';
import { useRoom } from '../room/roomContext';

const Screen = styled.div`
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: clamp(16px, 4vw, 40px);
  background: #000;
  font-family: var(--mono);
  font-size: 14px;
  line-height: 1.6;
  color: #c8c8c8;
  button {
    font: inherit;
    color: #fff;
  }
`;

const NoOsScreen = ({ onSetup }: { onSetup: () => void }) => {
  const { t } = useTranslation();
  const { discover } = useDiscoveries();
  const { inRoom } = useRoom();

  useEffect(() => {
    discover('noOs');
  }, [discover]);

  useEffect(() => {
    if (inRoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.key === 'Tab') return;
      if (e.target instanceof HTMLButtonElement) return;
      onSetup();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSetup, inRoom]);

  return (
    <Screen>
      <span>{t('os.noOs.title')}</span>
      <span>{t('os.noOs.body', { year: readYear() })}</span>
      <button onClick={onSetup} autoFocus>
        {t('os.noOs.action')}
      </button>
    </Screen>
  );
};

export default NoOsScreen;
