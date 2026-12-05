import { useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { THIS_YEAR, readYear, yearKey } from '../era';
import { useRoom } from '../room/roomContext';

const Bar = styled.div`
  flex: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  padding: 5px 12px;
  border-bottom: 1px solid #3a3a3a;
  background: #111;
  font-family: var(--mono);
  font-size: 12px;
  color: #a8a8a8;
  p {
    flex: 1;
    min-width: 12ch;
    margin: 0;
  }
  strong {
    color: #ffd23f;
  }
  button {
    padding: 2px 8px;
    border: 1px solid #4a4a4a;
    font: inherit;
    color: #e8e8e8;
    &:hover,
    &:focus-visible {
      background: #e8e8e8;
      color: #111;
    }
  }
`;

interface EraBarProps {
  onSetup: () => void;
  onPresent: () => void;
}

const EraBar = ({ onSetup, onPresent }: EraBarProps) => {
  const { t } = useTranslation();
  const { stepAway } = useRoom();
  const [year] = useState(readYear);

  return (
    <Bar>
      <p>
        <strong>{year}</strong> {t(`os.years.${yearKey(year)}`)}
      </p>
      <button onClick={() => stepAway(year)}>{t('os.context.stepAway')}</button>
      <button onClick={onSetup}>{t('os.era.setup')}</button>
      <button onClick={onPresent}>{t('os.era.present', { year: THIS_YEAR })}</button>
    </Bar>
  );
};

export default EraBar;
