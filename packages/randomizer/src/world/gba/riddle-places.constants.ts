/* @layer shared-game @kind constants */
import type { RegionId, ScreenId } from '@rotp/game-data';
import { riddleKey } from '../location-key';
import { RIDDLE_COUNT } from './gba.constants';
import type { LocationKey } from '../location-key';

const RIDDLE_REGION: RegionId = 'region-076';

const RIDDLE_SCREEN: ScreenId = 'screen-177';

const RIDDLE_NAME = 'Lumberjack Riddle';

const RIDDLE_ENEMIES: readonly number[] = [0x0d, 0x58, 0x8f];

const RIDDLE_LOCATIONS: readonly LocationKey[] = Array.from({ length: RIDDLE_COUNT }, (_unused, index) => riddleKey(index + 1));

export { RIDDLE_ENEMIES, RIDDLE_LOCATIONS, RIDDLE_NAME, RIDDLE_REGION, RIDDLE_SCREEN };
