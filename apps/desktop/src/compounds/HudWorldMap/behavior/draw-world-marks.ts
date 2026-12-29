/* @layer renderer-hud @kind logic */
import { DOT, NEXT_DOT, PIN_EDGE, SHADOW } from '../HudWorldMap.constants';
import type { PlacedMark, WorldMarkPictures } from '../HudWorldMap.type';

interface MarkBrush { size: number; now: number; pictureOf?: WorldMarkPictures }

const drawRound = (ctx: CanvasRenderingContext2D, { left, top, mark }: PlacedMark, size: number): void => {
  ctx.beginPath();
  ctx.arc(left, top, size * (mark.isChosen ? 0.62 : 0.5), 0, Math.PI * 2);
  ctx.lineWidth = size * 0.18;
  ctx.strokeStyle = PIN_EDGE;
  ctx.fillStyle = mark.isNext ? NEXT_DOT : DOT;
  ctx.stroke();
  ctx.fill();
  if (mark.number === undefined) return;
  ctx.fillStyle = PIN_EDGE;
  ctx.font = `700 ${size * 0.8}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(mark.number), left, top);
};

const drawWorldMarks = (ctx: CanvasRenderingContext2D, placed: readonly PlacedMark[], { size, now, pictureOf }: MarkBrush): void => {
  placed.forEach((one) => {
    const picture = pictureOf?.(one.mark, now);
    ctx.beginPath();
    ctx.ellipse(one.left + size * 0.1, one.top + size * 0.6, size * 0.6, size * 0.24, 0, 0, Math.PI * 2);
    ctx.fillStyle = SHADOW;
    ctx.fill();
    if (!picture) return drawRound(ctx, one, size);
    const wish = size * 2 * (one.mark.isChosen ? 1.15 : 1);
    const step = Math.max(1, Math.round(wish / picture.height));
    const [wide, tall] = [picture.width * step, picture.height * step];
    ctx.imageSmoothingEnabled = false;
    return ctx.drawImage(picture.image, Math.round(one.left - wide / 2), Math.round(one.top - tall / 2), wide, tall);
  });
};

export { drawWorldMarks };
