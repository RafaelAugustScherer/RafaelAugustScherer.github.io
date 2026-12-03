import { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { DISCOVERIES, useDiscoveries } from './discoveriesContext';

const showThenFade = keyframes`
  0% { opacity: 0; transform: translateY(-6px); }
  8%, 82% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: none; }
`;

const Toast = styled.div`
  position: absolute;
  top: 46px;
  right: 18px;
  padding: 7px 12px;
  background: rgba(5, 4, 10, 0.86);
  border: 1px solid var(--amber);
  box-shadow: 4px 4px 0 var(--ground-deep);
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--text);
  opacity: 0;
  animation: ${showThenFade} 3.6s ease-out forwards;
  span {
    margin-left: 10px;
    color: var(--amber);
  }
`;

const DiscoveryToast = () => {
  const { t } = useTranslation();
  const { found } = useDiscoveries();
  const [countAtStart] = useState(found.length);

  if (found.length <= countAtStart) return null;
  const latest = found[found.length - 1];

  return (
    <Toast key={latest} role="status">
      ◆ {t(`discoveries.names.${latest}`)}
      <span>
        {found.length}/{DISCOVERIES.length}
      </span>
    </Toast>
  );
};

export default DiscoveryToast;
