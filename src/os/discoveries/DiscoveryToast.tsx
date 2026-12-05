import { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { DISCOVERIES, useDiscoveries } from './discoveriesContext';

const SHOW_MS = 3600;

const appear = keyframes`
  from { opacity: 0; transform: translate(-50%, -6px); }
`;

const Region = styled.div`
  position: absolute;
  top: 78px;
  left: 50%;
`;

const Toast = styled.div`
  padding: 7px 12px;
  background: rgba(5, 4, 10, 0.86);
  border: 1px solid var(--amber);
  box-shadow: 4px 4px 0 var(--ground-deep);
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  white-space: nowrap;
  color: var(--text);
  transform: translateX(-50%);
  animation: ${appear} 0.25s ease-out;
  span {
    margin-left: 10px;
    color: var(--amber);
  }
`;

const DiscoveryToast = () => {
  const { t } = useTranslation();
  const { found } = useDiscoveries();
  const [announced, setAnnounced] = useState(found.length);

  useEffect(() => {
    if (found.length <= announced) return;
    const id = window.setTimeout(() => setAnnounced(found.length), SHOW_MS);
    return () => window.clearTimeout(id);
  }, [found.length, announced]);

  const latest = found.length > announced ? found[found.length - 1] : undefined;

  return (
    <Region role="status">
      {latest && (
        <Toast key={latest}>
          ◆ {t(`discoveries.names.${latest}`)}
          <span>
            {found.length}/{DISCOVERIES.length}
          </span>
        </Toast>
      )}
    </Region>
  );
};

export default DiscoveryToast;
