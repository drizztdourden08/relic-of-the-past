/* @layer bridge-wasm @kind logic */
import { DEFAULT_SPLITS } from '@rotp/run-record';
import type { SplitDef } from '@rotp/run-record';

const activeSplits = (): Promise<readonly SplitDef[]> => Promise.resolve(DEFAULT_SPLITS);

export { activeSplits };
