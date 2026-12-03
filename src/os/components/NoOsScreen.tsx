import { useEffect } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { readYear } from '../era';

const Screen = styled.button`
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
  text-align: left;
  color: #c8c8c8;
`;

const NoOsScreen = ({ onSetup }: { onSetup: () => void }) => {
  const { t } = useTranslation();
  const { discover } = useDiscoveries();

  useEffect(() => {
    discover('noOs');
  }, [discover]);

  useEffect(() => {
    window.addEventListener('keydown', onSetup);
    return () => window.removeEventListener('keydown', onSetup);
  }, [onSetup]);

  return (
    <Screen onClick={onSetup}>
      <span>{t('os.noOs.title')}</span>
      <span>{t('os.noOs.body', { year: readYear() })}</span>
      <span>{t('os.noOs.action')}</span>
    </Screen>
  );
};

export default NoOsScreen;
