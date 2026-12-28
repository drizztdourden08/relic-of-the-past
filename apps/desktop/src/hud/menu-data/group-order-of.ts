/* @layer renderer-hud @kind logic */
import { BOTTLE_GROUP, ITEM_GROUPS } from './item-groups.constants';

const groupOrderOf = (id: string, saved: number): number => {
  const at = ITEM_GROUPS.flat().indexOf(id);
  return at < 0 ? BOTTLE_GROUP - saved : at;
};

export { groupOrderOf };
