import { useEffect, useMemo } from 'react';
import { CanvasTexture, NearestFilter } from 'three';

type Paint = (ctx: CanvasRenderingContext2D, year: number) => void;

export const useCanvasTexture = (width: number, height: number, paint: Paint, year: number) => {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) paint(ctx, year);
    const painted = new CanvasTexture(canvas);
    painted.magFilter = NearestFilter;
    return painted;
  }, [width, height, paint, year]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
};
