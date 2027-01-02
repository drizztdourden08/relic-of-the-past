/* @layer shared-game @kind constants */
import { ARENA_BLOCK } from '../boss-arenas/arena-block.constants';
import { BOSS_SPOT_BLOCK } from '../boss-spots/boss-spot-block.constants';
import { KAKARIKO_PAINTING_BLOCK } from './kakariko-painting.constants';
import { CHECK_SCOPES } from '../check-scopes';
import { PRIZE_BLOCK } from '../dungeon-prizes';
import { FLUTE_BLOCK } from '../flute-dig-spot';
import { DUNGEON_KEY_BLOCK } from '../dungeon-keys/dungeon-key-block.constants';
import { ENTRANCE_BLOCK } from '../entrances/entrance-block.constants';
import { GBA_BLOCK } from '../gba';
import { GROVE_BLOCKS } from '../grove';
import { MEDALLION_BLOCK } from '../medallions/medallion-block.constants';
import { MINIGAME_BLOCKS } from '../minigames/blocks';
import { SELLER_BLOCK } from '../sellers/seller-block.constants';
import { TRICK_BLOCK } from '../tricks/trick-block.constants';
import { BUSH_BLOCK } from '../bushes/bush-block.constants';
import { POT_BLOCK } from '../pots/pot-block.constants';
import { DROP_BLOCK } from '../drops/drop-block.constants';
import { HARM_BLOCK } from '../enemy-numbers/blocks/harm-block.constants';
import { HEALTH_BLOCK } from '../enemy-numbers/blocks/health-block.constants';
import { ENEMY_SHUFFLE_BLOCK } from '../enemy-shuffle/enemy-shuffle-block.constants';
import { ONE_HIT_BLOCK } from '../one-hit/one-hit-block.constants';
import { TRACKER_TELLS_BLOCK } from '../tracker-tells/tracker-tells-block.constants';
import { TRAP_BLOCK } from '../traps/trap-block.constants';
import { THIEF_BLOCK } from '../thieves/thief-block.constants';
import { FLYING_BLOCK } from '../flying/flying-block.constants';
import { GEAR_BLOCK } from '../start-gear/gear-block.constants';
import { START_BLOCK } from '../start-of-game/start-block.constants';
import { GOAL_BLOCK } from '../goal/goal-block.constants';
import { TELLER_BLOCK } from '../tellers/teller-block.constants';
import { ELSEWHERE_BLOCK } from '../elsewhere/elsewhere-block.constants';
import { UNIVERSAL_KEY_BLOCK } from '../universal-keys/universal-key-block.constants';
import { settingSeedsOf } from '../setting-pattern';
import type { SettingBlock } from '../setting-pattern';
import type { OptionSeed } from '../options.type';

const SETTING_BLOCKS: readonly SettingBlock[] = [
  GOAL_BLOCK, START_BLOCK, GEAR_BLOCK, ENTRANCE_BLOCK, ...CHECK_SCOPES.map(({ block }) => block), KAKARIKO_PAINTING_BLOCK, PRIZE_BLOCK, FLUTE_BLOCK, BUSH_BLOCK, POT_BLOCK,
  DUNGEON_KEY_BLOCK, UNIVERSAL_KEY_BLOCK, ELSEWHERE_BLOCK, MEDALLION_BLOCK, BOSS_SPOT_BLOCK, SELLER_BLOCK, TELLER_BLOCK, FLYING_BLOCK,
  ...MINIGAME_BLOCKS, ...GROVE_BLOCKS, TRICK_BLOCK, ENEMY_SHUFFLE_BLOCK, HEALTH_BLOCK, HARM_BLOCK, DROP_BLOCK, THIEF_BLOCK, ARENA_BLOCK,
  ONE_HIT_BLOCK, TRAP_BLOCK, TRACKER_TELLS_BLOCK, GBA_BLOCK,
];

const SETTING_BLOCK_SEEDS: readonly OptionSeed[] = SETTING_BLOCKS.flatMap(settingSeedsOf);

const SETTING_BLOCK_KEYS: ReadonlySet<string> = new Set(SETTING_BLOCK_SEEDS.map(({ key }) => key));

export { SETTING_BLOCKS, SETTING_BLOCK_KEYS, SETTING_BLOCK_SEEDS };
