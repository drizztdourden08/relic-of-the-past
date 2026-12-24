/* @layer bridge-wasm @kind types */
import type { ByteWrite, INVENTORY_SLOT } from '@rotp/game-core';
import type { CheckGameId, CheckId, ItemId } from '@rotp/game-data';

type WriteRefusal = 'no-detection' | 'counter' | 'shop-or-pond' | 'second-bank' | 'derived' | 'item-byte' | 'not-saved' | 'still-held';

type PlannedWrite = Omit<ByteWrite, 'before'>;

type WritePlan = { writes: readonly PlannedWrite[] } | { refusal: WriteRefusal };

type FactWriter = (gameId: CheckGameId, block: Uint8Array, done: boolean) => readonly PlannedWrite[] | WriteRefusal | null;

type DungeonPartField = 'big-key' | 'map' | 'compass';

type DungeonPlanMode = 'complete' | 'reset';

interface ChecksPlan {
  writes: readonly PlannedWrite[];
  refused: number;
}

interface FileState {
  inventory: ReadonlySet<ItemId>;
  completed: ReadonlySet<CheckId>;
}

type SavedSlotBytes = Record<keyof typeof INVENTORY_SLOT, number>;

export type {
  ChecksPlan, DungeonPartField, DungeonPlanMode, FactWriter, FileState, PlannedWrite, SavedSlotBytes, WritePlan, WriteRefusal,
};
