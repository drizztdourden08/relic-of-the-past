/* @layer shared-game @kind logic */
import { TELLS_EVERYTHING, TRACKER_TELLS } from './tracker-tells.constants';
import type { TrackerTells } from './tracker-tells.type';

const leastTelling = (levels: readonly TrackerTells[]): TrackerTells =>
  TRACKER_TELLS[Math.max(0, ...levels.map((level) => TRACKER_TELLS.indexOf(level)))] ?? TELLS_EVERYTHING;

export { leastTelling };
