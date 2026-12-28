/* @layer renderer-components @kind logic */
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';
import { placementIndex } from '@rotp/packs';
import { itemAt } from '@app/checked-access';
import { hexRgb } from './hex-rgb';
import { CELL, OPAQUE } from './studio-art.constants';
import type { PictureLayout, Placement, StudioArt } from './studio-art.type';

const RGBA = 4;

const paintPlacement = (image: RgbaImage, placement: Placement, pixels: Uint8Array, row: readonly string[]): void => {
  for (let y = placement.y; y < placement.y + CELL; y += 1) {
    for (let x = placement.x; x < placement.x + CELL; x += 1) {
      const value = itemAt(pixels, placementIndex(placement, { x, y }));
      if (value === 0 || x < 0 || y < 0 || x >= image.width || y >= image.height) continue;
      image.rgba.set([...hexRgb(itemAt(row, value)), OPAQUE], (y * image.width + x) * RGBA);
    }
  }
};

const paintPicture = (layout: PictureLayout, art: StudioArt, paletteOf: (cell: string) => string): RgbaImage => {
  const image: RgbaImage = { width: layout.width, height: layout.height, rgba: new Uint8ClampedArray(layout.width * layout.height * RGBA) };
  for (const placement of layout.placements) {
    const pixels = art.cells[placement.cell];
    const row = art.rows[paletteOf(placement.cell)];
    if (pixels && row) paintPlacement(image, placement, pixels, row);
  }
  return image;
};

export { paintPicture };
