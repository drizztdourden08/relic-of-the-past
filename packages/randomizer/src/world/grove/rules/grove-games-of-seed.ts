/* @layer shared-game @kind logic */
import { createRng } from '../../../rng';
import type { PartialOptionValues } from '../../options.type';
import { settingOfPlace, settingOfValues } from '../../setting-pattern';
import { BALL_PLACE, GROVE_BALL_BLOCK } from '../blocks/grove-ball-block.constants';
import { GROVE_POTS_BLOCK, POTS_PLACE } from '../blocks/grove-pots-block.constants';
import { STREAM_HALF } from './grove-stream.constants';
import type { GroveGames } from '../grove.type';
import { groveBallRulesOf } from './grove-ball-rules-of';
import { grovePotRulesOf } from './grove-pot-rules-of';

const groveGamesOfSeed = (seed: string, values: PartialOptionValues): GroveGames | undefined => {
  const ball = groveBallRulesOf(seed, settingOfPlace(settingOfValues(GROVE_BALL_BLOCK, values), BALL_PLACE));
  const pots = grovePotRulesOf(seed, settingOfPlace(settingOfValues(GROVE_POTS_BLOCK, values), POTS_PLACE));
  if (ball === undefined && pots === undefined) return undefined;
  const rng = createRng(`${seed}:grove`);
  const stream = rng.int(STREAM_HALF) * STREAM_HALF + rng.int(STREAM_HALF);
  return { stream, ...(ball === undefined ? {} : { ball }), ...(pots === undefined ? {} : { pots }) };
};

export { groveGamesOfSeed };
