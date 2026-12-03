import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useNarrator } from './narratorContext';

const Box = styled.div`
  position: absolute;
  left: 50%;
  bottom: 96px;
  transform: translateX(-50%);
  z-index: 500;
  max-width: min(680px, calc(100vw - 200px));
  padding: 9px 16px;
  background: rgba(5, 4, 10, 0.86);
  border: 1px solid var(--line);
  border-left: 3px solid var(--cyan);
  font-family: var(--mono);
  font-size: 14px;
  line-height: 1.55;
  text-align: center;
  color: var(--text);
  pointer-events: none;
  user-select: none;
`;

const Unheard = styled.span`
  visibility: hidden;
`;

const Captions = () => {
  const { t } = useTranslation();
  const { mode, spoken } = useNarrator();

  if (!spoken) return null;
  if (mode === 'muffled') {
    return spoken.id === 'muffled' ? <Box aria-hidden>…</Box> : null;
  }

  const words = t(`narrator.lines.${spoken.id}`, { lng: spoken.lang }).split(' ');
  const heardCount = Math.max(1, Math.ceil(words.length * spoken.progress));

  return (
    <Box aria-hidden>
      {words.slice(0, heardCount).join(' ')}
      <Unheard> {words.slice(heardCount).join(' ')}</Unheard>
    </Box>
  );
};

export default Captions;
