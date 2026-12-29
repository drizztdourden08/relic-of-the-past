/* @layer renderer-components @kind logic */
import { all, getCheck } from '@rotp/game-data';
import type { CheckId, DungeonRecord } from '@rotp/game-data';
import { dungeonChecks, dungeonWorld, isCountedCheck, prizeFieldOf } from '@rotp/navigation';
import { placeName } from '@app/game/record-text';
import { FOUR_SWORD_DUNGEON } from '@app/stores/game-ui-store';
import type { DungeonRowModel } from '../DungeonsTab.type';

const rowOf = (dungeon: DungeonRecord, completed: ReadonlySet<CheckId>): DungeonRowModel => {
  const counted = dungeonChecks(dungeon).filter(isCountedCheck);
  const boss = dungeon.bossCheckId === undefined ? null : getCheck(dungeon.bossCheckId);
  return {
    dungeon,
    name: placeName(dungeon),
    world: dungeonWorld(dungeon),
    boss,
    bossDone: boss !== null && completed.has(boss.id),
    prize: prizeFieldOf(dungeon),
    checksDone: counted.filter(({ id }) => completed.has(id)).length,
    checksTotal: counted.length,
  };
};

const dungeonRows = (completed: ReadonlySet<CheckId>, hasPalace: boolean): DungeonRowModel[] => all('dungeon')
  .map((dungeon) => rowOf(dungeon, completed))
  .filter(({ dungeon, checksDone }) => dungeon.id !== FOUR_SWORD_DUNGEON || hasPalace || checksDone > 0);

export { dungeonRows };
