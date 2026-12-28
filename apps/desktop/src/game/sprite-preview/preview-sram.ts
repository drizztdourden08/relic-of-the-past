/* @layer bridge-wasm @kind logic */
import { SRAM_BYTES, newFileBlock, writeSlotBlock } from '@rotp/game-core';
import { PREVIEW_PLAYER } from './sprite-preview.constants';

const previewSram = (): Uint8Array | null => {
  const block = newFileBlock(PREVIEW_PLAYER);
  return block ? writeSlotBlock(new Uint8Array(SRAM_BYTES), 0, block) : null;
};

export { previewSram };
