import { useEffect } from 'react';
import NarratorButton from './NarratorButton';
import Captions from './Captions';
import { useNarrator } from './narratorContext';
import { useNarratorGuide } from './useNarratorGuide';

const Narrator = () => {
  const { silence } = useNarrator();
  useNarratorGuide();
  useEffect(() => silence, [silence]);

  return (
    <>
      <NarratorButton />
      <Captions />
    </>
  );
};

export default Narrator;
