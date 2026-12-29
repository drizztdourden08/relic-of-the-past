/* @layer renderer-lib @kind logic */
import { DPAD_ARMS } from '@rotp/input-mapping';
import type { DpadArm } from '@rotp/input-mapping';
import { armAt } from './arm-at';
import { OTHER_SIDE } from './dpad-picture.constants';
import type { ArmPicture, DpadPictures } from './dpad-picture.type';
import { drawTrimmed } from './draw-trimmed';
import { keptCanvas } from './kept-canvas';
import { newCanvas } from './new-canvas';

const pixelsOf = (picture: ArmPicture, box: ArmPicture['box'], size: number): Uint32Array | null => {
  const ctx = newCanvas(size);
  if (!ctx) return null;
  drawTrimmed(ctx, { ...picture, box }, size);
  return new Uint32Array(ctx.getImageData(0, 0, size, size).data.buffer);
};

const joined = (armPictures: ReadonlyMap<DpadArm, ArmPicture>, box: ArmPicture['box'], size: number): HTMLCanvasElement | null => {
  const ctx = newCanvas(size);
  if (!ctx) return null;
  const pixels = new Map([...new Set(armPictures.values())].map((picture) => [picture, pixelsOf(picture, box, size)]));
  const arms = new Map([...armPictures].map(([arm, picture]) => [arm, pixels.get(picture)]));
  const drawn = ctx.createImageData(size, size);
  const out = new Uint32Array(drawn.data.buffer);
  const middle = (size - 1) / 2;
  out.forEach((_, at) => {
    out[at] = arms.get(armAt((at % size) - middle, Math.floor(at / size) - middle))?.[at] ?? 0;
  });
  ctx.putImageData(drawn, 0, 0);
  return ctx.canvas;
};

const drawDpad = ({ rest, arms }: DpadPictures, held: ReadonlySet<DpadArm>, size: number): HTMLCanvasElement | null => {
  const first = rest ?? DPAD_ARMS.map((arm) => arms[arm]).find((picture) => picture !== undefined);
  if (!first) return null;
  const armPictures = new Map(DPAD_ARMS.map((arm) => (
    [arm, (held.has(arm) ? arms[arm] : rest ?? arms[OTHER_SIDE[arm]]) ?? first]
  )));
  const key = ['dpad', size, ...[...armPictures.values()].map(({ src }) => src)].join('|');
  return keptCanvas(key, () => joined(armPictures, first.box, size));
};

export { drawDpad };
