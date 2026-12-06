import { useEffect, useId, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { DISCOVERIES, useDiscoveries } from './discoveriesContext';

const flash = keyframes`
  0% { color: var(--amber); text-shadow: 0 0 12px var(--amber); }
  100% { color: inherit; text-shadow: none; }
`;

const Wrap = styled.div`
  position: relative;
`;

const Chip = styled.button`
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.04em;
  padding: 3px 8px;
  color: var(--text-dim);
  border: 1px solid var(--line);
  &:hover,
  &[aria-expanded='true'] {
    color: var(--cyan);
    border-color: var(--cyan-dim);
  }
  span {
    display: inline-block;
    animation: ${flash} 1.6s ease-out;
  }
`;

const Panel = styled.div`
  position: absolute;
  top: calc(100% + 9px);
  right: 0;
  width: max-content;
  min-width: 270px;
  max-width: calc(100vw - 24px);
  padding: 12px 14px;
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: 4px 4px 0 var(--ground-deep);
  font-family: var(--mono);
  font-size: 11.5px;
  h2 {
    margin: 0 0 8px;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--magenta);
  }
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    line-height: 1.9;
    color: var(--text);
    overflow: hidden;
    white-space: nowrap;
  }
  li.unfound {
    color: var(--line);
    letter-spacing: -0.08em;
    user-select: none;
  }
  p {
    margin: 10px 0 0;
    color: var(--text-faint);
    font-size: 10.5px;
  }
`;

const redactedBar = (index: number) => '█'.repeat(12 + ((index * 7) % 11));

const DiscoveryCounter = () => {
  const { t } = useTranslation();
  const { found } = useDiscoveries();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const count = t('discoveries.count', { found: found.length, total: DISCOVERIES.length });

  return (
    <Wrap ref={wrap}>
      <Chip
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${t('discoveries.title')}: ${count}`}
        title={t('discoveries.title')}
        onClick={() => setOpen(!open)}
      >
        ◆ <span key={found.length}>{found.length}/{DISCOVERIES.length}</span>
      </Chip>
      {open && (
        <Panel id={panelId}>
          <h2>{t('discoveries.title')}</h2>
          <ul>
            {DISCOVERIES.map((id, index) =>
              found.includes(id) ? (
                <li key={id}>▸ {t(`discoveries.names.${id}`)}</li>
              ) : (
                <li key={id} className="unfound" aria-hidden>
                  {redactedBar(index)}
                </li>
              )
            )}
          </ul>
          <p>{count}. {t('discoveries.rest')}</p>
        </Panel>
      )}
    </Wrap>
  );
};

export default DiscoveryCounter;
