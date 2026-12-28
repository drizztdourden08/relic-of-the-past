/* @layer renderer-hud @kind logic */
import { BOW_ITEM, ITEM_IDS } from './menu-data.constants';
import { SHARED_ENTRIES } from './shared-entries.constants';

const hudItemOf = (list: string, entry: string): number => {
  if (list === 'bows' || entry === 'bow') return BOW_ITEM;
  return SHARED_ENTRIES[entry]?.hudItem ?? ITEM_IDS.indexOf(entry) + 1;
};

export { hudItemOf };
