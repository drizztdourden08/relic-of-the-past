/* @layer shared-run @kind logic */
import { DEFAULT_LIST_ID, DEFAULT_SPLITS } from './default-splits.constants';
import type { SplitList } from './split.type';

const defaultList = (): SplitList => ({ id: DEFAULT_LIST_ID, name: '', splits: DEFAULT_SPLITS.map((split) => ({ ...split })) });

export { defaultList };
