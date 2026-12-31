/* @layer renderer-app @kind constants */
import { TRACKER_TELLS_LABELS } from '@rotp/randomizer';
import type { TrackerHidesTo } from '@rotp/features';

const LEVELS: readonly TrackerHidesTo[] = ['revealed', 'kinds', 'places', 'counts'];

const TRACKER_LEVEL_CHOICES = LEVELS.map((value) => ({ value, label: TRACKER_TELLS_LABELS[value] }));

export { TRACKER_LEVEL_CHOICES };
