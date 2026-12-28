/* @layer shared-storage @kind logic */
import type { SpriteTableIcon } from '@rotp/game-core';
import { hexWord } from '../../check/hex-word';
import { SPRITE_CELL_SIZE } from '../../sprite-pack.constants';
import { planarCell } from '../planar-cell';
import { hudWordsOf } from './hud-words-of';
import { ITEM_ART_SIZE, QUARTERS } from './item-art.constants';
import type { ItemArt } from './item-art.type';

const quarterOf = (pixels: Uint8Array, column: number, row: number): Uint8Array =>
  Uint8Array.from({ length: SPRITE_CELL_SIZE * SPRITE_CELL_SIZE }, (_, at) => {
    const x = column * SPRITE_CELL_SIZE + (at % SPRITE_CELL_SIZE);
    const y = row * SPRITE_CELL_SIZE + Math.floor(at / SPRITE_CELL_SIZE);
    return pixels[y * ITEM_ART_SIZE + x] ?? 0;
  });

const iconsOfItems = (items: readonly ItemArt[]): SpriteTableIcon[] => {
  const icons = new Map<string, SpriteTableIcon>();
  for (const { files, pixels, colors } of items) {
    const cells = QUARTERS.map(([column, row]) => planarCell(quarterOf(pixels, column, row)));
    for (const words of files.map(hudWordsOf)) {
      if (words && !icons.has(words.join())) icons.set(words.join(), { words, cells, colors: colors.map(hexWord) });
    }
  }
  return [...icons.values()];
};

export { iconsOfItems };
