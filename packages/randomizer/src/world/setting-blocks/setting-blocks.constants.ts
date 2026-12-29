/* @layer shared-game @kind constants */
import { BOSS_SPOT_BLOCK } from '../boss-spots/boss-spot-block.constants';
import { DUNGEON_KEY_BLOCK } from '../dungeon-keys/dungeon-key-block.constants';
import { MEDALLION_BLOCK } from '../medallions/medallion-block.constants';
import { MINIGAME_BLOCKS } from '../minigames/blocks';
import { SELLER_BLOCK } from '../sellers/seller-block.constants';
import { TRICK_BLOCK } from '../tricks/trick-block.constants';
import { settingSeedsOf } from '../setting-pattern';
import type { SettingBlock } from '../setting-pattern';
import type { OptionSeed } from '../options.type';

const SETTING_BLOCKS: readonly SettingBlock[] = [
  DUNGEON_KEY_BLOCK, MEDALLION_BLOCK, BOSS_SPOT_BLOCK, SELLER_BLOCK, ...MINIGAME_BLOCKS, TRICK_BLOCK,
];

const SETTING_BLOCK_SEEDS: readonly OptionSeed[] = SETTING_BLOCKS.flatMap(settingSeedsOf);

const SETTING_BLOCK_KEYS: ReadonlySet<string> = new Set(SETTING_BLOCK_SEEDS.map(({ key }) => key));

export { SETTING_BLOCKS, SETTING_BLOCK_KEYS, SETTING_BLOCK_SEEDS };
