/* @layer renderer-hud @kind logic */
import { FIRST_BOTTLE } from './menu-data.constants';
import type { HeldCell, MenuGame } from './menu-data.type';

const savedValueOf = ({ hudItem, saveIndex, value }: HeldCell, { items, bottles }: MenuGame['inventory']): number =>
  value ?? (hudItem >= FIRST_BOTTLE ? bottles[hudItem - FIRST_BOTTLE] : items[saveIndex]) ?? 0;

export { savedValueOf };
