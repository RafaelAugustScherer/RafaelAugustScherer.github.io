import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { forgetWipe } from '../wipe';

const RESTORE_STEP_MS = 55;
const RESTORE_STEP_PERCENT = 2;

const WIPE_LOG = [
  "removed '/usr/share/wallpaper/sunset'",
  "removed '/usr/bin/dock'",
  "removed '/usr/bin/browser'",
  "removed '/usr/bin/music'",
  "removed '/home/rafael/about.md'",
  "removed '/home/rafael/experience'",
  "removed '/home/rafael/projects'",
  "removed '/etc/narrator.conf'",
  "removed '/boot/ras-os.img'",
  'rm: cannot remove the floor you are standing on',
];

const Screen = styled.div`
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  padding: clamp(20px, 6vw, 68px);
  background: #000;
  font-family: var(--mono);
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--text-dim);
  h1 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text);
  }
  p {
    margin: 0;
    max-width: 62ch;
  }
  pre {
    margin: 0 0 10px;
    font: inherit;
    font-size: 12px;
    color: var(--text-faint);
  }
`;

const Restore = styled.button`
  align-self: flex-start;
  margin-top: 8px;
  padding: 8px 16px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cyan);
  border: 1px solid var(--cyan-dim);
  box-shadow: 4px 4px 0 var(--ground);
  &:hover {
    background: var(--cyan);
    color: #04121a;
  }
`;

const Bar = styled.div`
  width: min(420px, 100%);
  height: 14px;
  border: 1px solid var(--line);
  div {
    height: 100%;
    background: var(--cyan);
  }
`;

const WipedScreen = ({ onRestored }: { onRestored: () => void }) => {
  const { t } = useTranslation();
  const [percent, setPercent] = useState<number | null>(null);

  useEffect(() => {
    if (percent === null) return;
    const id = window.setTimeout(() => {
      if (percent < 100) {
        setPercent(percent + RESTORE_STEP_PERCENT);
        return;
      }
      forgetWipe();
      onRestored();
    }, RESTORE_STEP_MS);
    return () => window.clearTimeout(id);
  }, [percent, onRestored]);

  return (
    <Screen>
      <pre aria-hidden>{WIPE_LOG.join('\n')}</pre>
      <h1>{t('os.wiped.title')}</h1>
      <p>{t('os.wiped.body')}</p>
      {percent === null ? (
        <Restore onClick={() => setPercent(0)}>{t('os.wiped.restore')}</Restore>
      ) : (
        <>
          <p>
            {t('os.wiped.restoring')} {percent}%
          </p>
          <Bar role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <div style={{ width: `${percent}%` }} />
          </Bar>
        </>
      )}
    </Screen>
  );
};

export default WipedScreen;
