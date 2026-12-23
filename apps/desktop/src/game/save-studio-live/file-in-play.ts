/* @layer bridge-wasm @kind logic */
import { SRAM_SLOT_COUNT } from '@rotp/game-core';
import type { SramSlot } from '@rotp/game-core';
import { readCoreSram } from '../sram-sync/read-core-sram';
import { FILE_IN_PLAY_OFFSET } from './live.constants';

/** The file the running game plays, read from its own battery image, or null when it names none. */
const fileInPlay = (): SramSlot | null => {
  const sram = readCoreSram();
  if (sram === null || sram.length < FILE_IN_PLAY_OFFSET + 2) return null;
  const marker = (sram[FILE_IN_PLAY_OFFSET] ?? 0) | ((sram[FILE_IN_PLAY_OFFSET + 1] ?? 0) << 8);
  const slot = marker / 2 - 1;
  return Number.isInteger(slot) && slot >= 0 && slot < SRAM_SLOT_COUNT ? slot as SramSlot : null;
};

export { fileInPlay };
