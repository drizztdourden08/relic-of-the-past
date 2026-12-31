/* @layer bridge-wasm @kind types */
import type { CheckId, ItemId } from '@rotp/game-data';
import type { ItemKey } from '@rotp/randomizer';

type ItemReceivedListener = (itemId: ItemId, nativeItemId: number, method: number) => void;
type InventoryChangedListener = (inventory: Set<ItemId>) => void;
type LiveHoldings = { inventory: Set<ItemId>; hearts: number; bottles: number; gifts: readonly ItemKey[] };
type UnknownItemEntry = { id: number; method: number; timestamp: number };
type UnknownItemListener = (items: UnknownItemEntry[]) => void;
type CompletedChecksListener = (checks: Set<CheckId>) => void;
type ChecksRetakenListener = (checks: readonly CheckId[]) => void;
type EventStatusListener = (status: ReadonlyMap<CheckId, boolean>) => void;

interface TrackerState {
  readonly itemListeners: Set<ItemReceivedListener>;
  readonly inventoryListeners: Set<InventoryChangedListener>;
  readonly unknownItemListeners: Set<UnknownItemListener>;
  readonly completedChecksListeners: Set<CompletedChecksListener>;
  readonly checksRetakenListeners: Set<ChecksRetakenListener>;
  readonly eventStatusListeners: Set<EventStatusListener>;
  currentInventory: Set<ItemId>;
  heartsHeld: number;
  bottlesHeld: number;
  gifts: readonly ItemKey[];
  currentCompletedChecks: Set<CheckId>;
  currentEventStatus: Map<CheckId, boolean>;
  unknownItems: UnknownItemEntry[];
  pollIntervalId: ReturnType<typeof setInterval> | null;
}

export type {
  ItemReceivedListener, InventoryChangedListener, UnknownItemEntry, UnknownItemListener,
  ChecksRetakenListener, CompletedChecksListener, EventStatusListener, LiveHoldings, TrackerState,
};
