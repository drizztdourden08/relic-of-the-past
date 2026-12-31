/* @layer renderer-components @kind logic */
import { all, isListedRow } from '@rotp/game-data';
import type { RunKind, CheckId } from '@rotp/game-data';
import { blockSaveCounters, checkIdOfLocation, countedLocations } from '@rotp/randomizer';
import * as savesStore from '@app/storage/saves-store';
import { loadRandomizerPlacement, loadRoomRecord } from '@app/randomizer-placement-io';
import type { RoomRecord } from '@app/randomizer-placement-io';
import { checksOfRun, normalPlacement, offlineCompletedChecks, offlineHoldings, trackerCheckRecords, trackerStatuses } from '@rotp/navigation';
import { offlinePlayerName, slotBlockOffset, SRAM_SLOT_COUNT } from '@rotp/game-core';
import { armedCheckIdsOfPlacement } from '@app/game/randomizer-client';
import { EMPTY_FILTER } from '@app/hooks/useTrackerData/use-tracker-data.constants';
import { profileHasPalace } from './profile-has-palace';
import type { SaveFileChecks } from './home-tab.type';

const countStatuses = (slot: number, name: string | null, snapshot: ReadonlyMap<CheckId, string>): SaveFileChecks => {
  let taken = 0;
  let available = 0;
  let left = 0;
  for (const status of snapshot.values()) {
    if (status === 'completed') taken++;
    else if (status === 'reachable') available++;
    else left++;
  }
  return { slot, name, taken, available, left, total: snapshot.size };
};

const recordFor = async (profileId: string, runKind: RunKind): Promise<RoomRecord | null> => {
  if (runKind === 'online') return loadRoomRecord(profileId);
  const placement = runKind === 'seed' ? await loadRandomizerPlacement(profileId) : normalPlacement(await profileHasPalace(profileId));
  return placement === null ? null : { placement, checked: [], gifts: [] };
};

const computeSaveFileChecks = async (profileId: string, runKind: RunKind): Promise<SaveFileChecks[] | null> => {
  const [sramBuf, record] = await Promise.all([savesStore.readSram(profileId), recordFor(profileId, runKind)]);
  if (!sramBuf || !record) return null;

  const { placement, checked, gifts } = record;
  const sram = new Uint8Array(sramBuf);
  const isSeed = runKind !== 'normal';
  const armed: ReadonlySet<string> = isSeed ? armedCheckIdsOfPlacement(placement) : new Set();
  const isArmed = (checkId: string): boolean => armed.has(checkId);
  const roomChecks = checked.flatMap((location) => checkIdOfLocation(location) ?? []);
  const checks = checksOfRun(trackerCheckRecords(all('check'), placement), placement)
    .filter((check) => isListedRow(check, EMPTY_FILTER, { kind: runKind }));
  const rows: SaveFileChecks[] = [];
  for (let slot = 0; slot < SRAM_SLOT_COUNT; slot++) {
    const completed = offlineCompletedChecks(sram, slot, isArmed, isSeed);
    const block = slotBlockOffset(sram, slot);
    if (completed === null || block === null) continue;
    const statuses = trackerStatuses({
      placement, checks,
      ...offlineHoldings(sram, slot), gifts,
      completed: new Set([...completed, ...roomChecks]),
      fired: new Set([...countedLocations(blockSaveCounters(sram.subarray(block)), placement), ...checked]),
    });
    rows.push(countStatuses(slot, offlinePlayerName(sram, slot), statuses));
  }
  return rows.length > 0 ? rows : null;
};

export { computeSaveFileChecks };
