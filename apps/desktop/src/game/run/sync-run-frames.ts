/* @layer bridge-wasm @kind logic */
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { runSession } from './run-session';

const syncRunFrames = (frames: number): void => {
  const delta = frames - runSession.lastFrames;
  runSession.lastFrames = frames;
  if (delta > 0 && useRunStore.getState().run?.status === 'running') applyToRun({ kind: 'frames', frames: delta });
};

export { syncRunFrames };
