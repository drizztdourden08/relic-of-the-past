/* @layer renderer-components @kind logic */
import type { ShadowPart } from '@rotp/game-core';
import { sideFrame } from './side-frame';
import { stageInk } from './stage-ink';

const drawPartSide = (canvas: HTMLCanvasElement, part: ShadowPart): void => {
  const ctx = canvas.getContext('2d');
  const size = { width: canvas.clientWidth, height: canvas.clientHeight };
  if (!ctx || size.width === 0) return;
  const ratio = window.devicePixelRatio;
  canvas.width = Math.round(size.width * ratio);
  canvas.height = Math.round(size.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const ink = stageInk(canvas);
  const { points, scale, left, ground, long } = sideFrame(part, size);
  ctx.lineWidth = 2;
  ctx.strokeStyle = ink.quiet;
  ctx.strokeRect(left, ground, long, 0);
  ctx.beginPath();
  for (const { back, up } of points) ctx.lineTo(left + back * scale, ground - up * scale);
  ctx.closePath();
  ctx.fillStyle = ink.accent;
  ctx.globalAlpha = 0.2;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = ink.accent;
  ctx.stroke();
};

export { drawPartSide };
