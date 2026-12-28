/* @layer bridge-wasm @kind logic */
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';

const closeActiveRun = async (at: number): Promise<void> => {
  applyToRun({ kind: 'closed', at });
  await persistRun();
};

export { closeActiveRun };
