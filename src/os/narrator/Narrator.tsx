import NarratorButton from './NarratorButton';
import Captions from './Captions';
import { useNarratorGuide } from './useNarratorGuide';

const Narrator = () => {
  useNarratorGuide();
  return (
    <>
      <NarratorButton />
      <Captions />
    </>
  );
};

export default Narrator;
