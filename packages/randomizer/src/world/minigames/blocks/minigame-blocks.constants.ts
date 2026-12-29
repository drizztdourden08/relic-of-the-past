/* @layer shared-game @kind constants */
import type { SettingBlock } from '../../setting-pattern';
import { ARCHERY_BLOCK } from './archery-block.constants';
import { CHEST_BLOCK } from './chest-block.constants';
import { DIGGING_BLOCK } from './digging-block.constants';
import { MAZE_BLOCK } from './maze-block.constants';

const MINIGAME_BLOCKS: readonly SettingBlock[] = [CHEST_BLOCK, DIGGING_BLOCK, ARCHERY_BLOCK, MAZE_BLOCK];

export { MINIGAME_BLOCKS };
