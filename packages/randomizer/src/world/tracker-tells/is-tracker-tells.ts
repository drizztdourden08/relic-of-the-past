/* @layer shared-game @kind logic */
import { TRACKER_TELLS } from './tracker-tells.constants';
import type { TrackerTells } from './tracker-tells.type';

const isTrackerTells = (value: string): value is TrackerTells => TRACKER_TELLS.some((level) => level === value);

export { isTrackerTells };
