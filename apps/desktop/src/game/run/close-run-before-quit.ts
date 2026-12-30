/* @layer bridge-wasm @kind logic */
import { wasmGetRunFrames } from '@rotp/game-core';
import { applyRunEvent } from '@rotp/run-record';
import { log } from '../../log-bus';
import { useRunStore } from '../../stores/run-store';
import { saveProof } from '../race-proof';
import { persistRecord } from './persist-record';
import { LAST_WRITE_MS } from './run.constants';
import { runSession } from './run-session';
import { settledWithin } from './settled-within';
import { syncRunFrames } from './sync-run-frames';

const report = (error: unknown): void => log.error(`[Run] ${error instanceof Error ? error.message : String(error)}`);

const writeClosedCopy = async (): Promise<void> => {
  if (runSession.on) syncRunFrames(wasmGetRunFrames());
  const { run } = useRunStore.getState();
  if (run?.status === 'running') await persistRecord(applyRunEvent(run, { kind: 'closed', at: Date.now() }));
};

const writeRun = async (): Promise<void> => {
  await runSession.queue;
  await writeClosedCopy().catch(report);
  await saveProof();
  runSession.quitWritten = true;
};

const closeRunBeforeQuit = async (): Promise<'quit'> => {
  const isWritten = await settledWithin(writeRun().catch(report), LAST_WRITE_MS);
  if (!isWritten) log.error('[Run] The run was not written in time, the app closes without it');
  return 'quit';
};

export { closeRunBeforeQuit };
