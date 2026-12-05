import { useEffect, useMemo } from 'react';
import { CanvasTexture, NearestFilter } from 'three';

export type Paint = (ctx: CanvasRenderingContext2D) => void;

export const useCanvasTexture = (width: number, height: number, paint: Paint) => {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) paint(ctx);
    const painted = new CanvasTexture(canvas);
    painted.magFilter = NearestFilter;
    return painted;
  }, [width, height, paint]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
};
