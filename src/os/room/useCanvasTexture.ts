import { useEffect, useMemo } from 'react';
import { CanvasTexture, NearestFilter } from 'three';

export const useCanvasTexture = (paint: (year: number) => HTMLCanvasElement, year: number) => {
  const texture = useMemo(() => {
    const painted = new CanvasTexture(paint(year));
    painted.magFilter = NearestFilter;
    return painted;
  }, [paint, year]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
};
