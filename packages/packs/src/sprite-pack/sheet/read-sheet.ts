/* @layer shared-storage @kind logic */
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';
import { SpriteRefused } from '../check/sprite-refused';
import { decodePng } from '../png/decode-png';
import { pngSize } from '../png/png-size';
import type { RgbaPicture } from '../png/png.type';
import { SPRITE_CELL_SIZE, SPRITE_SHEET_WIDTH } from '../sprite-pack.constants';

const readSheet = async (bytes: Uint8Array | undefined, cells: number): Promise<RgbaPicture> => {
  const width = SPRITE_SHEET_WIDTH;
  const height = Math.max(1, Math.ceil(cells / SPRITE_SHEET_COLUMNS)) * SPRITE_CELL_SIZE;
  const size = bytes ? pngSize(bytes) : null;
  if (!bytes || !size) throw new SpriteRefused('bad-picture');
  if (size.width !== width || size.height !== height || cells === 0) {
    throw new SpriteRefused('wrong-size', `${size.width} x ${size.height}, needs ${width} x ${height}`);
  }
  const picture = await decodePng(bytes, { width, height });
  if (!picture) throw new SpriteRefused('bad-picture');
  return picture;
};

export { readSheet };
