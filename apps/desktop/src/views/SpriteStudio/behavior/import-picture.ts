/* @layer renderer-components @kind logic */
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { colorSpan } from './color-span';
import { hitPicture } from './hit-picture';
import { nearestColor } from './nearest-color';
import { paletteOfCell } from './palette-of-cell';
import { HALF_ALPHA } from './studio-art.constants';
import type { PictureLayout, StudioArt } from './studio-art.type';

const RGBA = 4;
const ALPHA = 3;
const NOTHING: StudioArt = { cells: {}, rows: {} };

type ImportParams = { target: SpriteTargetRecord; layout: PictureLayout; art: StudioArt; image: RgbaImage };

const importPicture = ({ target, layout, art, image }: ImportParams): StudioArt => {
  const paletteOf = paletteOfCell(target);
  const cells = { ...art.cells };
  for (let at = 0; at < layout.width * layout.height; at += 1) {
    const hit = hitPicture(layout, NOTHING, { x: at % layout.width, y: Math.floor(at / layout.width) });
    const source = hit ? art.cells[hit.cell] : undefined;
    if (!hit || !source) continue;
    if (cells[hit.cell] === source) cells[hit.cell] = source.slice();
    const palette = paletteOf(hit.cell);
    const rgb = image.rgba.subarray(at * RGBA, at * RGBA + RGBA);
    cells[hit.cell][hit.index] = rgb[ALPHA] < HALF_ALPHA ? 0 : nearestColor({ row: art.rows[palette], ...colorSpan(target, palette) }, rgb);
  }
  return { ...art, cells };
};

export { importPicture };
