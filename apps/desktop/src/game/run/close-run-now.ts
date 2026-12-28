/* @layer bridge-wasm @kind logic */
import { wasmGetRunFrames } from '@rotp/game-core';
import { log } from '../../log-bus';
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';
import { runSession } from './run-session';
import { syncRunFrames } from './sync-run-frames';

const closeRunNow = (): void => {
  if (runSession.on) syncRunFrames(wasmGetRunFrames());
  applyToRun({ kind: 'closed', at: Date.now() });
  persistRun().catch((error: unknown) => {
    log.error(`[Run] ${error instanceof Error ? error.message : String(error)}`);
  });
};

export { closeRunNow };
