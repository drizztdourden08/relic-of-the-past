/* @layer renderer-components @kind logic */
import { all, getCheck, getRegion } from '@rotp/game-data';
import type { CheckId, DungeonRecord } from '@rotp/game-data';
import { dungeonChecks, isCountedCheck, prizeFieldOf } from '@rotp/navigation';
import { placeName } from '@app/game/record-text';
import type { DungeonRowModel } from '../DungeonsTab.type';

const worldOf = ({ regionIds }: DungeonRecord): 'light' | 'dark' => {
  const [first] = regionIds;
  return first !== undefined && getRegion(first).world === 'dark' ? 'dark' : 'light';
};

const rowOf = (dungeon: DungeonRecord, completed: ReadonlySet<CheckId>): DungeonRowModel => {
  const counted = dungeonChecks(dungeon).filter(isCountedCheck);
  const boss = dungeon.bossCheckId === undefined ? null : getCheck(dungeon.bossCheckId);
  return {
    dungeon,
    name: placeName(dungeon),
    world: worldOf(dungeon),
    boss,
    bossDone: boss !== null && completed.has(boss.id),
    prize: prizeFieldOf(dungeon),
    checksDone: counted.filter(({ id }) => completed.has(id)).length,
    checksTotal: counted.length,
  };
};

/** One row per dungeon record, in record order, with what the draft holds of it. */
const dungeonRows = (completed: ReadonlySet<CheckId>): DungeonRowModel[] => all('dungeon').map((dungeon) => rowOf(dungeon, completed));

export { dungeonRows };
