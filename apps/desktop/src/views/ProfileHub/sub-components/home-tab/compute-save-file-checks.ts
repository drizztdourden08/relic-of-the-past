/* @layer renderer-components @kind logic */
import { all, isListedRow } from '@rotp/game-data';
import type { RunKind, CheckId } from '@rotp/game-data';
import { blockSaveCounters, countedLocations } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import * as savesStore from '@app/storage/saves-store';
import { loadRandomizerPlacement } from '@app/randomizer-placement-io';
import { checksOfRun, offlineCompletedChecks, normalPlacement, trackerCheckRecords } from '@rotp/navigation';
import { offlinePlayerName, slotBlockOffset, SRAM_SLOT_COUNT } from '@rotp/game-core';
import { armedCheckIdsOfPlacement, computeTrackerSnapshot } from '@app/game/randomizer-client';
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

const placementFor = async (profileId: string, runKind: RunKind): Promise<Placement | null> => {
  if (runKind === 'online') return null;
  return runKind === 'seed' ? loadRandomizerPlacement(profileId) : normalPlacement(await profileHasPalace(profileId));
};

const computeSaveFileChecks = async (profileId: string, runKind: RunKind): Promise<SaveFileChecks[] | null> => {
  const [sramBuf, placement] = await Promise.all([
    savesStore.readSram(profileId),
    placementFor(profileId, runKind),
  ]);
  if (!sramBuf || !placement) return null;

  const sram = new Uint8Array(sramBuf);
  const isSeed = runKind === 'seed';
  const armed: ReadonlySet<string> = isSeed ? armedCheckIdsOfPlacement(placement) : new Set();
  const isArmed = (checkId: string): boolean => armed.has(checkId);
  const checks = checksOfRun(trackerCheckRecords(all('check'), placement), placement)
    .filter((check) => isListedRow(check, EMPTY_FILTER, { kind: runKind }));
  const rows: SaveFileChecks[] = [];
  for (let slot = 0; slot < SRAM_SLOT_COUNT; slot++) {
    const completed = offlineCompletedChecks(sram, slot, isArmed, isSeed);
    const block = slotBlockOffset(sram, slot);
    if (completed === null || block === null) continue;
    const counted = new Set(countedLocations(blockSaveCounters(sram.subarray(block)), placement));
    const snapshot = computeTrackerSnapshot(placement, completed, checks, counted);
    rows.push(countStatuses(slot, offlinePlayerName(sram, slot), snapshot));
  }
  return rows.length > 0 ? rows : null;
};

export { computeSaveFileChecks };
