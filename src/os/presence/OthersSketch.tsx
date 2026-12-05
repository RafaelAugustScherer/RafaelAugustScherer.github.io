import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { drawShape, scaled } from '../components/sketchShapes';
import { useLive } from './presenceContext';

const MAGENTA = '255, 0, 234';

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 42;
  pointer-events: none;
`;

const OthersSketch = () => {
  const { sketches } = useLive();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.lineCap = 'round';
      ctx.lineWidth = 2 * dpr;
      ctx.strokeStyle = `rgb(${MAGENTA})`;
      ctx.fillStyle = `rgb(${MAGENTA})`;
      ctx.shadowColor = `rgba(${MAGENTA}, 0.85)`;
      ctx.shadowBlur = 8 * dpr;
      for (const shape of Object.values(sketches).flat()) drawShape(ctx, scaled(shape, width, height), dpr);
    };
    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [sketches]);

  return <Canvas ref={canvasRef} aria-hidden />;
};

export default OthersSketch;
