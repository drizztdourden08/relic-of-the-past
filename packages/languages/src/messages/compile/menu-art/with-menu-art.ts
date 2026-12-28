/* @layer shared-game @kind logic */
import { HUD_TILE_BYTES, PORT_EXTRA_FIRST_TILE, PORT_EXTRA_TILE_COUNT } from '@rotp/asset-extraction';
import type { ScreenPayload } from '@rotp/asset-extraction';
import { TILE_MASK } from '../../pack-set/names-from-screens.constants';
import { ART_FIRST_INDEX, ART_INK, GROUND_PIXEL, INK_PIXEL, MENU_ART } from './menu-art.constants';

const BLOCK_BYTES = PORT_EXTRA_TILE_COUNT * HUD_TILE_BYTES;

const planeOf = (row: string, bit: number): number =>
  [...row].reduce((byte, dot) => (byte << 1) | (((dot === ART_INK ? INK_PIXEL : GROUND_PIXEL) >> bit) & 1), 0);

const tileBytes = (rows: readonly string[]): number[] => rows.flatMap((row) => [planeOf(row, 0), planeOf(row, 1)]);

const namesArt = (tables: ScreenPayload['pauseText']): boolean =>
  Object.values(tables).some((words) => words.some((word) => {
    const index = (word & TILE_MASK) - PORT_EXTRA_FIRST_TILE - ART_FIRST_INDEX;
    return index >= 0 && index < PORT_EXTRA_TILE_COUNT - ART_FIRST_INDEX;
  }));

const withMenuArt = (screens: ScreenPayload): ScreenPayload => {
  if (!namesArt(screens.pauseText)) return screens;
  const block = new Uint8Array(BLOCK_BYTES);
  if (screens.hudExtraTiles) block.set(screens.hudExtraTiles);
  block.set(Object.values(MENU_ART).flatMap(tileBytes), ART_FIRST_INDEX * HUD_TILE_BYTES);
  return { ...screens, hudExtraTiles: block };
};

export { withMenuArt };
