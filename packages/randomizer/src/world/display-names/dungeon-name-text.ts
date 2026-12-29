/* @layer shared-game @kind logic */
import { getDungeon } from '@rotp/game-data';
import type { DungeonId } from '@rotp/game-data';
import { namedText } from '../options/named-text';

const dungeonNameText = (dungeon: DungeonId): string => namedText(`record-places:${dungeon}.name`, getDungeon(dungeon).name);

export { dungeonNameText };
