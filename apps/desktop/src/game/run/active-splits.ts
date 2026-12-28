/* @layer bridge-wasm @kind logic */
import { activeListOf, runSplitsOf } from '@rotp/run-record';
import type { SplitDef } from '@rotp/run-record';
import { loadSplitLists } from '../../storage/split-lists-store';

const activeSplits = async (): Promise<SplitDef[]> => runSplitsOf(activeListOf(await loadSplitLists()));

export { activeSplits };
