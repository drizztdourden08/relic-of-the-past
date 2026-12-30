/* @layer shared-game @kind constants */
import { OUTDOOR_REGIONS, flyingExit } from '../flying';

const BIRD_CALLS: ReadonlySet<string> = new Set(OUTDOOR_REGIONS.map(flyingExit.call));

export { BIRD_CALLS };
