/* @layer renderer-hud @kind logic */
import type { FairyFrame, FairyProps } from '../FairyCursor.type';
import { drawOrb } from './draw-orb';

const paintFairy = (ctx: CanvasRenderingContext2D, frame: FairyFrame | undefined, box: FairyProps['rect'], state: { glowing: boolean; age: number }): void => {
  if (state.glowing || !frame?.foot) return drawOrb(ctx, box.w, state.age);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(frame.image, -box.w / 2, -box.h / 2, box.w, box.h);
};

export { paintFairy };
