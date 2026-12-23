/* @layer renderer-app @kind logic */
import { setInput, wasmGetPaused, wasmSetPaused } from '@rotp/game-core';
import { STEP_CHUNK_FRAMES } from '@app/boot/input-script/input-script.constants';
import { runChunk } from '@app/boot/input-script/run-chunk';
import { getInputManager } from '@app/input/input-manager/get-input-manager';

const runHeld = async (mask: number, frames: number): Promise<boolean> => {
  setInput(mask);
  for (let left = frames; left > 0; left -= STEP_CHUNK_FRAMES) {
    if (!(await runChunk(Math.min(left, STEP_CHUNK_FRAMES)))) return false;
  }
  return true;
};

/**
 * Holds a pad mask for a number of frames, then runs more frames with nothing held, on the
 * frame stepper the input-script player uses: the core is paused and advanced one frame
 * per tick, so the count is exact however slow the machine is. The pause state and the
 * user's own input come back afterwards. Answers false when the core stopped taking steps.
 */
const pressButtons = async (mask: number, frames: number, idleFrames: number): Promise<boolean> => {
  const manager = getInputManager();
  const wasPaused = wasmGetPaused();
  manager.setInputSuppressed(true);
  wasmSetPaused(true);
  try {
    return (await runHeld(mask, frames)) && (await runHeld(0, idleFrames));
  } finally {
    setInput(0);
    wasmSetPaused(wasPaused);
    manager.setInputSuppressed(false);
  }
};

export { pressButtons };
