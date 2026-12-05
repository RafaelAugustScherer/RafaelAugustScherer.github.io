import type { Paint } from '../useCanvasTexture';

const HORIZON = 42;
const RUINS = [
  { x: 4, width: 9, height: 9 },
  { x: 15, width: 5, height: 15 },
  { x: 22, width: 8, height: 6 },
  { x: 36, width: 4, height: 11 },
  { x: 52, width: 7, height: 8 },
  { x: 84, width: 8, height: 13 },
];
const ASH = [
  [7, 9],
  [19, 30],
  [31, 14],
  [44, 6],
  [58, 21],
  [66, 35],
  [79, 11],
  [90, 27],
  [12, 38],
  [50, 33],
];

export const paintSunset: Paint = (ctx) => {
  const sky = ctx.createLinearGradient(0, 0, 0, 64);
  sky.addColorStop(0, '#0b0620');
  sky.addColorStop(0.62, '#3a1058');
  sky.addColorStop(1, '#0b0912');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 96, 64);

  const sun = ctx.createLinearGradient(0, 8, 0, 42);
  sun.addColorStop(0, '#ffb340');
  sun.addColorStop(1, '#ff00ea');
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(48, 26, 17, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3a1058';
  for (let y = 26; y < 44; y += 4) ctx.fillRect(28, y, 40, 1);

  ctx.fillStyle = '#0b0912';
  ctx.fillRect(0, HORIZON, 96, 22);
  ctx.fillStyle = '#01fbfb';
  for (let y = 44; y < 64; y += 5) ctx.fillRect(0, y, 96, 1);
  for (let x = 0; x < 96; x += 12) ctx.fillRect(x, HORIZON, 1, 22);
};

export const paintDusk: Paint = (ctx) => {
  const sky = ctx.createLinearGradient(0, 0, 0, 64);
  sky.addColorStop(0, '#16224f');
  sky.addColorStop(0.7, '#d9785a');
  sky.addColorStop(1, '#f2b46a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 96, 64);
  ctx.fillStyle = '#141a2e';
  ctx.fillRect(0, 50, 96, 14);
  ctx.fillRect(10, 40, 14, 10);
  ctx.fillRect(40, 34, 10, 16);
  ctx.fillRect(66, 43, 18, 7);
};

export const paintBlast: Paint = (ctx) => {
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, '#ff8a1e');
  sky.addColorStop(1, '#fff3c4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 96, 64);

  const fireball = ctx.createRadialGradient(66, HORIZON, 2, 66, HORIZON, 34);
  fireball.addColorStop(0, '#ffffff');
  fireball.addColorStop(0.45, '#fff6b0');
  fireball.addColorStop(0.8, '#ffb340');
  fireball.addColorStop(1, 'rgba(255, 138, 30, 0)');
  ctx.fillStyle = fireball;
  ctx.fillRect(0, 0, 96, 64);

  ctx.fillStyle = '#2a1206';
  ctx.fillRect(0, HORIZON, 96, 22);
  ctx.fillStyle = '#ffb340';
  for (let y = 44; y < 64; y += 5) ctx.fillRect(0, y, 96, 1);
  for (let x = 0; x < 96; x += 12) ctx.fillRect(x, HORIZON, 1, 22);
};

export const paintWasteland: Paint = (ctx) => {
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, '#231a10');
  sky.addColorStop(0.6, '#6b4a1f');
  sky.addColorStop(1, '#c98a2e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 96, 64);

  ctx.fillStyle = 'rgba(240, 205, 130, 0.5)';
  ctx.beginPath();
  ctx.arc(48, 26, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6b4a1f';
  for (let y = 26; y < 44; y += 4) ctx.fillRect(28, y, 40, 1);

  ctx.fillStyle = '#2e2014';
  ctx.fillRect(69, 20, 4, 22);
  ctx.fillRect(66, 36, 10, 6);
  ctx.beginPath();
  ctx.ellipse(71, 17, 13, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a8662a';
  ctx.fillRect(61, 21, 20, 1);

  ctx.fillStyle = '#16100a';
  ctx.fillRect(0, HORIZON, 96, 22);
  RUINS.forEach(({ x, width, height }) => {
    ctx.fillRect(x, HORIZON - height, width, height);
    ctx.fillRect(x + 2, HORIZON - height - 3, 2, 3);
  });
  ctx.fillStyle = '#5a4526';
  for (let y = 44; y < 64; y += 5) ctx.fillRect(0, y, 96, 1);
  for (let x = 0; x < 96; x += 24) ctx.fillRect(x, HORIZON, 1, 22);

  ctx.fillStyle = 'rgba(255, 236, 200, 0.7)';
  ASH.forEach(([x, y]) => ctx.fillRect(x, y, 1, 1));
};

export const paintAshSky: Paint = (ctx) => {
  const sky = ctx.createLinearGradient(0, 0, 32, 32);
  sky.addColorStop(0, '#6b4a1f');
  sky.addColorStop(1, '#c98a2e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 32, 32);
  ctx.fillStyle = 'rgba(255, 236, 200, 0.7)';
  ASH.forEach(([x, y]) => ctx.fillRect(x % 32, y % 32, 1, 1));
};
