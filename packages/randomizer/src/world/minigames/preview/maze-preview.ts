/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { BlockSetting } from '../../setting-pattern';
import type { MazeRaceSetting } from '../blocks/block-fields.type';
import { clockSecondsOfLength } from '../maze';

const mazePreview = (setting: BlockSetting): readonly Text[] => {
  const { way, length, clock, extra, item } = setting.places['maze'] as MazeRaceSetting;
  const [from, to] = clockSecondsOfLength(length, extra);
  return [msg('randomizer-world:block.minigame.preview.maze', { way, clock, item, from, to })];
};

export { mazePreview };
