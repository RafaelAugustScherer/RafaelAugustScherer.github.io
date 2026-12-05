import type { Shape } from '../presence/protocol';

export const scaled = (shape: Shape, width: number, height: number): Shape => {
  if (shape.kind === 'point') return { kind: 'point', x: shape.x * width, y: shape.y * height };
  if (shape.kind === 'circle') {
    return { kind: 'circle', cx: shape.cx * width, cy: shape.cy * height, r: shape.r * width };
  }
  return {
    kind: 'line',
    x1: shape.x1 * width,
    y1: shape.y1 * height,
    x2: shape.x2 * width,
    y2: shape.y2 * height,
  };
};

export const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape, dpr: number) => {
  ctx.setLineDash([]);
  ctx.beginPath();
  if (shape.kind === 'point') {
    ctx.arc(shape.x * dpr, shape.y * dpr, 3 * dpr, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  if (shape.kind === 'line') {
    ctx.moveTo(shape.x1 * dpr, shape.y1 * dpr);
    ctx.lineTo(shape.x2 * dpr, shape.y2 * dpr);
  } else {
    ctx.arc(shape.cx * dpr, shape.cy * dpr, shape.r * dpr, 0, Math.PI * 2);
  }
  ctx.stroke();
};
