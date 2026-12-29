/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { BlockSetting, SettingFields, SettingRange } from '../setting-pattern';
import type { ThiefFields } from './thieves.type';

const spanOf = ([from, to]: SettingRange): string => (from === to ? String(from) : `${from}-${to}`);

const thiefPreview = (setting: BlockSetting): readonly Text[] => {
  const { beatable, health, takes, rupees, bombs, arrows } = (setting as BlockSetting<SettingFields, ThiefFields>).common;
  return [
    beatable ? msg('randomizer-world:block.thieves.preview.beatable', { health: spanOf(health) })
      : msg('randomizer-world:block.thieves.preview.unbeaten'),
    takes ? msg('randomizer-world:block.thieves.preview.takes', { rupees: spanOf(rupees), bombs: spanOf(bombs), arrows: spanOf(arrows) })
      : msg('randomizer-world:block.thieves.preview.original'),
  ];
};

export { thiefPreview };
