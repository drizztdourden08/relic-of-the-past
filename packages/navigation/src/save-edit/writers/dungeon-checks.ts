/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord, DungeonRecord } from '@rotp/game-data';

/** Every check and event of a dungeon, in record order. */
const dungeonChecks = ({ id }: DungeonRecord): CheckRecord[] => all('check').filter(({ dungeonId }) => dungeonId === id);

export { dungeonChecks };
