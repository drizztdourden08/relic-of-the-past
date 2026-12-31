/* @layer bridge-wasm @kind logic */
import { getItem } from '@rotp/game-data';
import { getModule } from '@rotp/game-core';
import { log } from '../../../log-bus';
import { bottlesOf, inventoryToItemSet, parseInventoryBuffer, setsEqual, trackerState } from '@rotp/navigation';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';
import { HEALTH_PER_HEART } from './poll-inventory-state.constants';
import { bottleMarksOf } from './bottle-marks-of';
import { heapOf } from './heap-of';
import { notifyListeners } from './notify-listeners';
import { pollRoomFlags } from './poll-room-flags';
import type { EmscriptenModule } from '@rotp/game-core';

const ignoreRoomFlagFailure = (): void => undefined;

const readInventory = (heap: Uint8Array, ptr: number, force: boolean): void => {
  const raw = parseInventoryBuffer(heap, ptr);
  useBottleMarksStore.getState().setMarks(bottleMarksOf(raw));
  trackerState.bottlesHeld = bottlesOf(raw);
  const newInventory = inventoryToItemSet(raw);
  const heartsHeld = Math.floor(raw.healthCapacity / HEALTH_PER_HEART);
  if (!force && heartsHeld === trackerState.heartsHeld && setsEqual(trackerState.currentInventory, newInventory)) return;
  trackerState.heartsHeld = heartsHeld;
  log.app(`[Tracker] Inventory changed: ${[...newInventory].map((id) => getItem(id).name).join(', ') || '(empty)'}`);
  trackerState.currentInventory = newInventory;
  notifyListeners(trackerState.inventoryListeners, newInventory);
};

const pollInventory = (mod: EmscriptenModule, heap: Uint8Array, force: boolean): boolean => {
  try {
    const ptr = mod.ccall('WasmGetInventoryState', 'number', [], []);
    if (!ptr) return false;
    readInventory(heap, ptr, force);
  } catch {
    return true;
  }
  return true;
};

const pollInventoryState = (force = false): void => {
  const mod = getModule();
  if (!mod) return;

  const heap = heapOf(mod);
  if (!heap) return;

  if (!pollInventory(mod, heap, force)) return;

  try {
    pollRoomFlags(force);
  } catch {
    ignoreRoomFlagFailure();
  }
};

export { pollInventoryState };
