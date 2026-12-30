/* @layer bridge-wasm @kind logic */
import { wasmGetRunFrames } from '@rotp/game-core';
import { applyRunEvent } from '@rotp/run-record';
import { log } from '../../log-bus';
import { useRunStore } from '../../stores/run-store';
import { saveProof } from '../race-proof';
import { persistRecord } from './persist-record';
import { runSession } from './run-session';
import { syncRunFrames } from './sync-run-frames';

const writeClosedCopy = async (): Promise<void> => {
  if (runSession.on) syncRunFrames(wasmGetRunFrames());
  const { run } = useRunStore.getState();
  if (run?.status === 'running') await persistRecord(applyRunEvent(run, { kind: 'closed', at: Date.now() }));
};

const closeRunBeforeQuit = async (): Promise<'quit'> => {
  await runSession.queue;
  await writeClosedCopy().catch((error: unknown) => {
    log.error(`[Run] ${error instanceof Error ? error.message : String(error)}`);
  });
  await saveProof();
  runSession.quitWritten = true;
  return 'quit';
};

export { closeRunBeforeQuit };
