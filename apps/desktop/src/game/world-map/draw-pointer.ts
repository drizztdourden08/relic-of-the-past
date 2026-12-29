/* @layer renderer-lib @kind logic */
import { POINTER_LINES, QUARTER_TURN, SHEET_SIZE } from './mark-pictures.constants';

const drawPointer = (ctx: OffscreenCanvasRenderingContext2D, turn: number): void => {
  ctx.save();
  ctx.translate(SHEET_SIZE / 2, SHEET_SIZE / 2);
  ctx.rotate((Math.round(turn / QUARTER_TURN) * Math.PI) / 2);
  for (const [colour, top, wide] of POINTER_LINES) {
    ctx.fillStyle = colour;
    ctx.fillRect(-Math.floor(wide / 2), top, wide, 1);
  }
  ctx.restore();
};

export { drawPointer };
