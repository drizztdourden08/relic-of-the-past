/* @layer renderer-components @kind logic */
import { all, getDungeon, getRegion } from '@rotp/game-data';
import type { CheckId, CheckRecord } from '@rotp/game-data';
import { isCountedCheck } from '@rotp/navigation';
import type { WriteRefusal } from '@rotp/navigation';
import { checkName, placeName } from '@app/game/record-text';
import type { CheckRowModel } from '../ChecksTab.type';

const NO_PLACE = '';

const rowOf = (check: CheckRecord, completed: ReadonlySet<CheckId>, refusals: ReadonlyMap<CheckId, WriteRefusal>): CheckRowModel => {
  const region = check.regionId === undefined ? null : getRegion(check.regionId);
  const dungeonId = check.dungeonId ?? region?.dungeonId;
  return {
    id: check.id,
    name: checkName(check),
    world: region?.world ?? 'none',
    region: region === null ? NO_PLACE : placeName(region),
    dungeon: dungeonId === undefined ? NO_PLACE : placeName(getDungeon(dungeonId)),
    state: completed.has(check.id) ? 'done' : 'open',
    write: refusals.get(check.id) ?? 'writable',
  };
};

/** One row per counted check, in record order, with what the draft holds of it. */
const checkRows = (completed: ReadonlySet<CheckId>, refusals: ReadonlyMap<CheckId, WriteRefusal>): CheckRowModel[] => (
  all('check').filter(isCountedCheck).map((check) => rowOf(check, completed, refusals))
);

export { checkRows };
