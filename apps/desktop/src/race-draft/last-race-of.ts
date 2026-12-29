/* @layer renderer-lib @kind logic */
import type { RaceSetup } from '@rotp/run-record';

const lastRaceOf = (profiles: readonly Profile[]): RaceSetup | null =>
  [...profiles].sort((a, b) => b.created - a.created).find(({ race }) => race !== undefined)?.race ?? null;

export { lastRaceOf };
