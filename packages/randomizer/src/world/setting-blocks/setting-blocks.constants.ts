/* @layer shared-game @kind constants */
import { GROVE_BLOCKS } from '../grove';
import { MEDALLION_BLOCK } from '../medallions/medallion-block.constants';
import { MINIGAME_BLOCKS } from '../minigames/blocks';
import { settingSeedsOf } from '../setting-pattern';
import type { SettingBlock } from '../setting-pattern';
import type { OptionSeed } from '../options.type';

/** Every option built with the shared setting block. A block listed here is in the catalog, the form, the races and the online files. */
const SETTING_BLOCKS: readonly SettingBlock[] = [MEDALLION_BLOCK, ...MINIGAME_BLOCKS, ...GROVE_BLOCKS];

const SETTING_BLOCK_SEEDS: readonly OptionSeed[] = SETTING_BLOCKS.flatMap(settingSeedsOf);

const SETTING_BLOCK_KEYS: ReadonlySet<string> = new Set(SETTING_BLOCK_SEEDS.map(({ key }) => key));

export { SETTING_BLOCKS, SETTING_BLOCK_KEYS, SETTING_BLOCK_SEEDS };
