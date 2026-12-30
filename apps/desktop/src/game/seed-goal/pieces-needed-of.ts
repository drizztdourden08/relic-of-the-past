/* @layer bridge-wasm @kind logic */
import type { SeedGoal } from '@rotp/randomizer';

const piecesNeededOf = (goal?: SeedGoal): number | undefined => (goal?.conditions.includes('pieces') === true ? goal.pieces : undefined);

export { piecesNeededOf };
