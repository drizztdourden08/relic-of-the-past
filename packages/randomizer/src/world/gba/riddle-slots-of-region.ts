/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { riddleKey } from '../location-key';
import { RIDDLE_REGION } from './riddle-places.constants';
import type { LocationKey } from '../location-key';
import type { SeedGba } from './gba.type';

const riddleSlotsOfRegion = (gba: SeedGba | undefined, region: RegionId): readonly LocationKey[] =>
  (region === RIDDLE_REGION ? (gba?.riddles ?? []).map(riddleKey) : []);

export { riddleSlotsOfRegion };
