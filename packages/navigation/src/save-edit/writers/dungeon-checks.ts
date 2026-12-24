/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord, DungeonRecord } from '@rotp/game-data';

const dungeonChecks = ({ id }: DungeonRecord): CheckRecord[] => all('check').filter(({ dungeonId }) => dungeonId === id);

export { dungeonChecks };
