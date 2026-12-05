import { useEffect } from 'react';
import { useOS } from '../osContext';
import NarratorButton from './NarratorButton';
import Captions from './Captions';
import { useNarrator } from './narratorContext';
import { useNarratorGuide } from './useNarratorGuide';
import { useNarratorCompany } from './useNarratorCompany';

const NarratorOnStage = () => {
  const { silence } = useNarrator();
  useNarratorGuide();
  useNarratorCompany();
  useEffect(() => silence, [silence]);

  return (
    <>
      <NarratorButton />
      <Captions />
    </>
  );
};

const Narrator = () => {
  const { state } = useOS();
  return state.screen === 'boot' ? null : <NarratorOnStage />;
};

export default Narrator;
