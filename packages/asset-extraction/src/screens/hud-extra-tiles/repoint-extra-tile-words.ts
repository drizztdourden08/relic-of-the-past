/* @layer shared-asset-extraction @kind logic */
import type { HudExtraTilesSource } from '../screen-payload.type';
import { PORT_EXTRA_FIRST_TILE, TILE_NUMBER_MASK } from './hud-extra-tiles.constants';

/** The words with every extra HUD tile renamed to the port's tile for it, palette and priority bits kept. */
const repointExtraTileWords = (words: Uint16Array, source?: HudExtraTilesSource): Uint16Array => {
  if (!source) return words;
  return words.map((word) => {
    const offset = (word & TILE_NUMBER_MASK) - source.firstTile;
    return offset >= 0 && offset < source.count ? (word & ~TILE_NUMBER_MASK) | (PORT_EXTRA_FIRST_TILE + offset) : word;
  });
};

export { repointExtraTileWords };
