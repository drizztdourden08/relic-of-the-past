/* @layer renderer-lib @kind logic */
import { writeJson } from '@drizztdourden08/brock-core';
import { readSplitLists } from '@rotp/run-record';
import type { SplitLists } from '@rotp/run-record';
import { platformFiles } from '../platform-files';
import { SPLIT_LISTS_FILE } from './split-lists.constants';

const saveSplitLists = (lists: SplitLists): Promise<void> => writeJson(platformFiles(), SPLIT_LISTS_FILE, readSplitLists(lists));

export { saveSplitLists };
