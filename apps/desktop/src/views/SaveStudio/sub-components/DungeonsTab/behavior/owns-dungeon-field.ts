/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';

/** The fields the Dungeons tab edits: keys, maps, compasses and the rewards no earlier tab took. */
const ownsDungeonField = (field: SaveField): boolean => field.group === 'dungeon';

export { ownsDungeonField };
