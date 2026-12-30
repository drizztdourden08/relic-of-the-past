/* @layer shared-game @kind constants */
import { TOWER_ARENAS } from '../../../boss-arenas';
import { arenaDefeat } from './arena-defeat';

const FINAL_TOWER_SUB_BOSSES = {
  bottom: arenaDefeat(TOWER_ARENAS.first),
  middle: arenaDefeat(TOWER_ARENAS.second),
  top: arenaDefeat(TOWER_ARENAS.third),
} as const;

export { FINAL_TOWER_SUB_BOSSES };
