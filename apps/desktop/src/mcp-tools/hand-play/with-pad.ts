/* @layer renderer-app @kind logic */
import { setInput, wasmGetPaused, wasmSetPaused } from '@rotp/game-core';
import { STEP_CHUNK_FRAMES } from '@app/boot/input-script/input-script.constants';
import { runChunk } from '@app/boot/input-script/run-chunk';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import type { Pad } from './hand-play.type';
import { CALL_BUDGET_MS } from './time-budget.constants';

const hold = async (mask: number, frames: number): Promise<boolean> => {
  setInput(mask);
  try {
    for (let left = frames; left > 0; left -= STEP_CHUNK_FRAMES) {
      if (!(await runChunk(Math.min(left, STEP_CHUNK_FRAMES)))) return false;
    }
    return true;
  } finally {
    setInput(0);
  }
};

const withPad = async <Result>(work: (pad: Pad) => Promise<Result>): Promise<Result> => {
  const manager = getInputManager();
  const wasPaused = wasmGetPaused();
  const deadline = performance.now() + CALL_BUDGET_MS;
  manager.setInputSuppressed(true);
  wasmSetPaused(true);
  try {
    return await work({ hold, isOutOfTime: () => performance.now() >= deadline });
  } finally {
    setInput(0);
    wasmSetPaused(wasPaused);
    manager.setInputSuppressed(false);
  }
};

export { withPad };
