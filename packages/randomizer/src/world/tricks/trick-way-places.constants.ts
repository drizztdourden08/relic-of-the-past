/* @layer shared-game @kind data */
import type { RegionId } from '@rotp/game-data';
import type { LogicTrickId } from './trick-logic.type';

const TRICK_WAY_PLACES: Readonly<Partial<Record<LogicTrickId, readonly RegionId[]>>> = {
  hover: [
    'region-159', 'region-192', 'region-200', 'region-209', 'region-214', 'region-219', 'region-231', 'region-233', 'region-239',
  ],
  'bomb-jump': ['region-192'],
  'ow-boots-clip': ['region-007'],
  'bunny-revival': ['region-197', 'region-228'],
  'surf-state': ['region-034', 'region-036', 'region-037', 'region-041', 'region-046'],
  'fairy-water': ['region-004', 'region-005', 'region-008', 'region-060'],
};

export { TRICK_WAY_PLACES };
