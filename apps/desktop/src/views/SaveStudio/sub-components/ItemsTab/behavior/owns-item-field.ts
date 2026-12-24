/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { TAB_COUNTER_IDS, TAB_FLAG_PREFIXES, TAB_GROUPS } from '../ItemsTab.constants';

const ownsItemField = (field: SaveField): boolean => (
  TAB_GROUPS.has(field.group) || TAB_COUNTER_IDS.has(field.id) || TAB_FLAG_PREFIXES.some((prefix) => field.id.startsWith(prefix))
);

export { ownsItemField };
