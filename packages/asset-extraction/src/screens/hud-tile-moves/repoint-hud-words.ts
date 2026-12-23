/* @layer shared-asset-extraction @kind logic */
import type { HudTileMove } from '../screen-payload.type';
import { TILE_NUMBER_MASK } from './hud-tile-moves.constants';

/** The words with every moved tile renamed to the tile that took it, palette and priority bits kept. */
const repointHudWords = (words: Uint16Array, moves: readonly HudTileMove[] = []): Uint16Array =>
  words.map((word) => {
    const move = moves.find(({ from }) => from === (word & TILE_NUMBER_MASK));
    return move ? (word & ~TILE_NUMBER_MASK) | move.to : word;
  });

export { repointHudWords };
