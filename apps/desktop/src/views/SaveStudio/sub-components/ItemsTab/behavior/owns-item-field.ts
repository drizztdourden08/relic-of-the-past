/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { TAB_COUNTER_IDS, TAB_FLAG_PREFIXES, TAB_GROUPS } from '../ItemsTab.constants';

/** The fields the Items tab edits: items, gear, abilities, its counters, the pendants and the crystals. */
const ownsItemField = (field: SaveField): boolean => (
  TAB_GROUPS.has(field.group) || TAB_COUNTER_IDS.has(field.id) || TAB_FLAG_PREFIXES.some((prefix) => field.id.startsWith(prefix))
);

export { ownsItemField };
