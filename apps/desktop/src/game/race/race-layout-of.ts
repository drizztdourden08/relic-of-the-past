/* @layer renderer-lib @kind logic */
import type { RaceSetup } from '@rotp/run-record';

const raceLayoutOf = ({ packs }: RaceSetup): string | undefined => packs.find(({ kind }) => kind === 'hud')?.id;

export { raceLayoutOf };
