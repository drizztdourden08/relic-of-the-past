/* @layer site-kit @kind logic */
import { CARD_RADIUS, CARD_SCALE } from './card-picture.constants';
import type { CardPalette, CardPicture, CardTextOp } from './card-picture.type';

const paintText = (ctx: CanvasRenderingContext2D, op: CardTextOp, palette: CardPalette): void => {
  ctx.font = `${op.bold ? '600 ' : ''}${op.size}px ${palette[op.face]}`;
  ctx.fillStyle = palette[op.ink];
  ctx.textAlign = op.end ? 'right' : 'left';
  ctx.fillText(op.text, op.x, op.y, op.room);
};

const paintCardPicture = (canvas: HTMLCanvasElement, picture: CardPicture, palette: CardPalette): boolean => {
  const { width, height, ops } = picture;
  const ctx = canvas.getContext('2d');
  if (ctx === null) return false;
  canvas.width = width * CARD_SCALE;
  canvas.height = height * CARD_SCALE;
  ctx.scale(CARD_SCALE, CARD_SCALE);
  ctx.beginPath();
  ctx.roundRect(0.5, 0.5, width - 1, height - 1, CARD_RADIUS);
  ctx.fillStyle = palette.ground;
  ctx.fill();
  ctx.strokeStyle = palette.border;
  ctx.stroke();
  ctx.textBaseline = 'alphabetic';
  ops.forEach((op) => paintText(ctx, op, palette));
  return true;
};

export { paintCardPicture };
