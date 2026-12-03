import { useEffect } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';

const Screen = styled.div`
  position: fixed;
  inset: 0;
  display: grid;
  place-content: center;
  gap: 10px;
  padding: 16px;
  background: #000;
  font-family: var(--mono);
  font-size: 12px;
  line-height: 1.6;
  text-align: center;
  color: var(--text-dim);
  h1 {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--cyan);
  }
  p {
    margin: 0;
  }
`;

const Bottom = () => {
  const { t } = useTranslation();
  const { discover } = useDiscoveries();

  useEffect(() => {
    discover('bottom');
  }, [discover]);

  return (
    <Screen>
      <h1>{t('os.bottom.title')}</h1>
      <p>{t('os.bottom.body')}</p>
    </Screen>
  );
};

export default Bottom;
