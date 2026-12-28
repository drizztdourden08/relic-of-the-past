/* @layer renderer-lib @kind logic */
import { readJson } from '@drizztdourden08/brock-core';
import { readSplitLists } from '@rotp/run-record';
import type { SplitLists } from '@rotp/run-record';
import { platformFiles } from '../platform-files';
import { SPLIT_LISTS_FILE } from './split-lists.constants';

const loadSplitLists = async (): Promise<SplitLists> => readSplitLists(await readJson<unknown>(platformFiles(), SPLIT_LISTS_FILE, null));

export { loadSplitLists };
