/* @layer renderer-components @kind logic */
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { pictureHits } from '@rotp/packs';
import { colorSpan } from './color-span';
import { hexRgb } from './hex-rgb';
import { nearestColor } from './nearest-color';
import { paletteOfCell } from './palette-of-cell';
import { HALF_ALPHA } from './studio-art.constants';
import type { PictureHit, PictureLayout, StudioArt } from './studio-art.type';

const RGBA = 4;
const ALPHA = 3;

type ImportParams = { target: SpriteTargetRecord; layout: PictureLayout; art: StudioArt; image: RgbaImage };

const importPicture = ({ target, layout, art, image }: ImportParams): StudioArt => {
  const paletteOf = paletteOfCell(target);
  const cells = { ...art.cells };

  const write = ({ cell, index }: PictureHit, value: number): void => {
    if (cells[cell][index] === value) return;
    if (cells[cell] === art.cells[cell]) cells[cell] = art.cells[cell].slice();
    cells[cell][index] = value;
  };

  for (let at = 0; at < layout.width * layout.height; at += 1) {
    const point = { x: at % layout.width, y: Math.floor(at / layout.width) };
    const hits = pictureHits(layout, point).filter(({ cell }) => art.cells[cell]);
    const seen = hits.find(({ cell, index }) => art.cells[cell][index] !== 0);
    const rgb = [...image.rgba.subarray(at * RGBA, at * RGBA + RGBA)];
    if (rgb[ALPHA] < HALF_ALPHA) {
      hits.forEach((hit) => write(hit, 0));
      continue;
    }
    const hit = seen ?? hits[0];
    if (!hit) continue;
    const palette = paletteOf(hit.cell);
    const row = art.rows[palette];
    const shown = seen ? hexRgb(row[art.cells[seen.cell][seen.index]]) : [];
    if (seen && shown.every((value, channel) => value === rgb[channel])) continue;
    write(hit, nearestColor({ row, ...colorSpan(target, palette) }, rgb));
  }
  return { ...art, cells };
};

export { importPicture };
