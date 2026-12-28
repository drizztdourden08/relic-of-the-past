/* @layer renderer-components @kind logic */
import { pictureHits } from '@rotp/packs';
import { itemAt } from '@app/checked-access';
import type { ImportParams, PixelEdit } from './import-picture.type';
import { importedPixel } from './imported-pixel';
import { paletteOfCell } from './palette-of-cell';
import { ALPHA, HALF_ALPHA, RGBA } from './studio-art.constants';
import type { StudioArt } from './studio-art.type';

const importPicture = ({ target, layout, art, image }: ImportParams): StudioArt => {
  const paletteOf = paletteOfCell(target);
  const cells = { ...art.cells };

  const write = ({ hit: { cell, index }, value }: PixelEdit): void => {
    const now = cells[cell];
    if (!now || now[index] === value) return;
    const mine = now === art.cells[cell] ? now.slice() : now;
    mine[index] = value;
    cells[cell] = mine;
  };

  for (let at = 0; at < layout.width * layout.height; at += 1) {
    const point = { x: at % layout.width, y: Math.floor(at / layout.width) };
    const hits = pictureHits(layout, point).filter(({ cell }) => art.cells[cell]);
    const rgb = [...image.rgba.subarray(at * RGBA, at * RGBA + RGBA)];
    if (itemAt(rgb, ALPHA) < HALF_ALPHA) {
      hits.forEach((hit) => write({ hit, value: 0 }));
      continue;
    }
    const edit = importedPixel({ target, art, paletteOf, hits, rgb });
    if (edit) write(edit);
  }
  return { ...art, cells };
};

export { importPicture };
