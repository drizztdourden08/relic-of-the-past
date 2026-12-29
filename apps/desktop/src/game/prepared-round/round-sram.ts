/* @layer bridge-wasm @kind logic */
import { SRAM_BYTES, newFileBlock, writeSlotBlock } from '@rotp/game-core';
import { openWorldBlock } from '@rotp/navigation';
import { ROUND_SLOT } from './prepared-round.constants';

const roundSram = (playerName: string): Uint8Array | null => {
  const file = newFileBlock(playerName);
  return file ? writeSlotBlock(new Uint8Array(SRAM_BYTES), ROUND_SLOT, openWorldBlock(file)) : null;
};

export { roundSram };
