/* @layer shared-run @kind logic */
import { defaultList } from './default-list';
import type { SplitList, SplitLists } from './split.type';

const activeListOf = (kept: SplitLists): SplitList =>
  kept.lists.find((list) => list.id === kept.activeId) ?? kept.lists[0] ?? defaultList();

export { activeListOf };
