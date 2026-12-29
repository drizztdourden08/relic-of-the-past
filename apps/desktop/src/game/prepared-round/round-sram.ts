/* @layer bridge-wasm @kind logic */
import { SRAM_BYTES, newFileBlock, writeSlotBlock } from '@rotp/game-core';
import { openWorldBlock } from '@rotp/navigation';
import type { HideRules } from '@rotp/play-modes';
import { ROUND_SLOT } from './prepared-round.constants';

const roundSram = (playerName: string, items: HideRules['items']): Uint8Array | null => {
  const file = newFileBlock(playerName);
  return file ? writeSlotBlock(new Uint8Array(SRAM_BYTES), ROUND_SLOT, openWorldBlock(file, items)) : null;
};

export { roundSram };
