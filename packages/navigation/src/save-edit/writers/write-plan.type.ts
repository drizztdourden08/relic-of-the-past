/* @layer bridge-wasm @kind types */
import type { ByteWrite } from '@rotp/game-core';
import type { CheckGameId } from '@rotp/game-data';

type WriteRefusal = 'no-detection' | 'counter' | 'shop-or-pond' | 'second-bank' | 'derived' | 'item-byte' | 'not-saved' | 'still-held';

type PlannedWrite = Omit<ByteWrite, 'before'>;

type WritePlan = { writes: readonly PlannedWrite[] } | { refusal: WriteRefusal };

type FactWriter = (gameId: CheckGameId, block: Uint8Array, done: boolean) => readonly PlannedWrite[] | WriteRefusal | null;

type DungeonPlanMode = 'complete' | 'reset';

interface ChecksPlan {
  writes: readonly PlannedWrite[];
  refused: number;
}

export type { ChecksPlan, DungeonPlanMode, FactWriter, PlannedWrite, WritePlan, WriteRefusal };
