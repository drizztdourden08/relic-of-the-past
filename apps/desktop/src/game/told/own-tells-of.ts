/* @layer renderer-lib @kind logic */
import type { TrackerSettings } from '@rotp/features';
import { TELLS_EVERYTHING } from '@rotp/randomizer';
import type { TrackerTells } from '@rotp/randomizer';

const ownTellsOf = ({ trackerHides, trackerHidesTo }: TrackerSettings): TrackerTells =>
  (trackerHides ? trackerHidesTo : TELLS_EVERYTHING);

export { ownTellsOf };
