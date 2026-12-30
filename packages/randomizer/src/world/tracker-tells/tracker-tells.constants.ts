/* @layer shared-game @kind constants */
import type { TrackerTells } from './tracker-tells.type';

const TRACKER_TELLS: readonly TrackerTells[] = ['everything', 'revealed', 'kinds', 'places', 'counts'];

const TELLS_EVERYTHING: TrackerTells = 'everything';

export { TELLS_EVERYTHING, TRACKER_TELLS };
