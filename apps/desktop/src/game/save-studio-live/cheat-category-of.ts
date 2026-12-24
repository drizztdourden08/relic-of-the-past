/* @layer bridge-wasm @kind logic */
import { fieldsAtOffset } from '@rotp/game-core';
import { STAT_FIELD_ID } from './live.constants';
import type { WriteCategory } from './live.type';

const cheatCategoryOf = (offset: number): WriteCategory => (
  fieldsAtOffset(offset).some(({ id, group }) => group === 'counter' || STAT_FIELD_ID.test(id)) ? 'stats' : 'items'
);

export { cheatCategoryOf };
