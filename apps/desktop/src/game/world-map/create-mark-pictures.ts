/* @layer renderer-lib @kind logic */
import type { MarkPicture, WorldMark, WorldMarkPictures } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import type { SignPicture, WorldSigns } from '@rotp/game-core';
import { drawPointer } from './draw-pointer';
import { markSign } from './mark-sign';
import { NUMBER_SHIFT, SHEET_SIZE } from './mark-pictures.constants';
import { numberSign } from './number-sign';

const putSign = (ctx: OffscreenCanvasRenderingContext2D, { size, colours }: SignPicture, shift: number): void => {
  const stamp = new OffscreenCanvas(size, size);
  stamp.getContext('2d')?.putImageData(new ImageData(colours, size, size), 0, 0);
  const at = (SHEET_SIZE - size) / 2 + shift;
  ctx.drawImage(stamp, at, at);
};

const createMarkPictures = (signs: WorldSigns, head: SignPicture | null, isStill: () => boolean): WorldMarkPictures => {
  const made = new Map<string, MarkPicture>();

  const make = (mark: WorldMark, main: SignPicture): MarkPicture => {
    const image = new OffscreenCanvas(SHEET_SIZE, SHEET_SIZE);
    const ctx = image.getContext('2d');
    if (ctx) {
      if (mark.turn !== undefined) drawPointer(ctx, mark.turn);
      putSign(ctx, main, 0);
      const number = numberSign(mark);
      if (number) putSign(ctx, signs[number], NUMBER_SHIFT);
    }
    return { image, width: SHEET_SIZE, height: SHEET_SIZE };
  };

  return (mark, now) => {
    const name = markSign(mark, now, isStill());
    const main = name ? signs[name] : head;
    if (!main) return null;
    const key = `${name ?? 'hero'}:${mark.number ?? ''}:${mark.turn ?? ''}`;
    const picture = made.get(key) ?? make(mark, main);
    made.set(key, picture);
    return picture;
  };
};

export { createMarkPictures };
