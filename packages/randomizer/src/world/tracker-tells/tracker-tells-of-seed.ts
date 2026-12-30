/* @layer shared-game @kind logic */
import { settingOfValues } from '../setting-pattern';
import { isTrackerTells } from './is-tracker-tells';
import { TRACKER_TELLS_BLOCK } from './tracker-tells-block.constants';
import { TELLS_EVERYTHING } from './tracker-tells.constants';
import type { PartialOptionValues } from '../options.type';
import type { TrackerTells } from './tracker-tells.type';

const trackerTellsOfSeed = (values: PartialOptionValues): TrackerTells | undefined => {
  const { tells } = settingOfValues(TRACKER_TELLS_BLOCK, values).common;
  return isTrackerTells(tells) && tells !== TELLS_EVERYTHING ? tells : undefined;
};

export { trackerTellsOfSeed };
