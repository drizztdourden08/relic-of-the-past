/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';

const ownsDungeonField = (field: SaveField): boolean => field.group === 'dungeon';

export { ownsDungeonField };
