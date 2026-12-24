/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckRecord, DungeonRecord } from '@rotp/game-data';
import { blockCompletedChecks } from './block-completed-checks';
import { dungeonChecks } from './dungeon-checks';

const clearableChecks = (dungeon: DungeonRecord, block: Uint8Array): CheckRecord[] => {
  const completed = blockCompletedChecks(block);
  return dungeonChecks(dungeon).filter(({ requirements }) => (
    requirements === undefined || !('checkId' in requirements)
    || getCheck(requirements.checkId).dungeonId === dungeon.id || completed.has(requirements.checkId)
  ));
};

export { clearableChecks };
