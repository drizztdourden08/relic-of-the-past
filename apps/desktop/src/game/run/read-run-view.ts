/* @layer bridge-wasm @kind logic */
import { wasmGetRunFrames } from '@rotp/game-core';
import { runView } from '@rotp/run-record';
import type { RunRecord, RunView } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { runSession } from './run-session';

const withLiveFrames = (run: RunRecord): RunRecord => {
  if (run.status !== 'running' || !runSession.on) return run;
  return { ...run, frames: run.frames + Math.max(0, wasmGetRunFrames() - runSession.lastFrames) };
};

const readRunView = (): RunView => {
  const { run, best, enabled } = useRunStore.getState();
  return runView({ run: run === null ? null : withLiveFrames(run), best, now: Date.now(), enabled });
};

export { readRunView };
