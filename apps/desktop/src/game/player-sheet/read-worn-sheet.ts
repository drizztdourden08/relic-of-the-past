/* @layer renderer-lib @kind logic */
import type { PlayerSheet } from '@rotp/game-data';
import { loadSheet } from './load-sheet';
import { loadStockSheet } from '../stock-player-sheet';

const readWornSheet = async (romFile: string | null, custom: string | null): Promise<PlayerSheet | null> => {
  const stock = romFile ? await loadStockSheet(romFile) : null;
  if (!custom) return stock;
  return (await loadSheet(custom, stock?.original)) ?? stock;
};

export { readWornSheet };
