/* @layer renderer-lib @kind logic */
import { POINTER, SHEET_SIZE } from './mark-pictures.constants';

const drawPointer = (ctx: OffscreenCanvasRenderingContext2D, turn: number): void => {
  ctx.save();
  ctx.translate(SHEET_SIZE / 2, SHEET_SIZE / 2);
  ctx.rotate((turn * Math.PI) / 180);
  ctx.beginPath();
  ctx.moveTo(0, -POINTER.reach - POINTER.long / 2);
  ctx.lineTo(POINTER.half, -POINTER.reach + POINTER.long / 2);
  ctx.lineTo(-POINTER.half, -POINTER.reach + POINTER.long / 2);
  ctx.closePath();
  ctx.strokeStyle = POINTER.edge;
  ctx.fillStyle = POINTER.fill;
  ctx.stroke();
  ctx.fill();
  ctx.restore();
};

export { drawPointer };
