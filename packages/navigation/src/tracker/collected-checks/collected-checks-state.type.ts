/* @layer bridge-wasm @kind types */
import type { CheckId } from '@rotp/game-data';

type CollectedChecksState = {
  collected: ReadonlySet<CheckId>;
  inSave: ReadonlySet<CheckId>;
  settled: ReadonlySet<CheckId> | null;
};

export type { CollectedChecksState };
