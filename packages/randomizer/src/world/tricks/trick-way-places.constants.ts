/* @layer shared-game @kind data */
import type { RegionId } from '@rotp/game-data';

const TRICK_WAY_PLACES: Readonly<Record<string, readonly RegionId[]>> = {
  hover: [
    'region-159', 'region-192', 'region-200', 'region-209', 'region-214', 'region-219', 'region-231', 'region-233', 'region-239',
  ],
  'bomb-jump': ['region-192'],
};

export { TRICK_WAY_PLACES };
