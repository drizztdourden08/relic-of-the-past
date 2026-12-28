/* @layer renderer-lib @kind logic */
import { wasmStreamFrame } from '@rotp/game-core';
import { SNES_BUTTONS, SNES_BUTTON_BITS } from '@rotp/game-data';
import type { StreamSlices } from '@rotp/stream-views';

const readStreamInput = (): StreamSlices['input'] => {
  const inputs = wasmStreamFrame()?.inputs ?? 0;
  return { pressed: SNES_BUTTONS.filter((button) => (inputs & (1 << SNES_BUTTON_BITS[button])) !== 0) };
};

export { readStreamInput };
