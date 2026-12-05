import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { readYear } from '../era';

const Frame = styled.iframe`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  background: #000;
`;

const ClassicScreen = () => {
  const { t } = useTranslation();
  const { discover } = useDiscoveries();
  const [year] = useState(readYear);

  useEffect(() => {
    discover('classic');
  }, [discover]);

  return <Frame src={`${import.meta.env.BASE_URL}eras/classic/${year}.html`} title={t('os.classic.title', { year })} />;
};

export default ClassicScreen;
