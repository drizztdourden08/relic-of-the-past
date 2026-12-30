/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { isLedOff, settingOfPlace } from '../setting-pattern';
import { PRIZE_CHOICES } from './prize-choices.constants';
import { PRIZE_SETTING_PLACES } from './prize-places.constants';
import type { BlockSetting, SettingPlace } from '../setting-pattern';
import type { PrizeSetting } from './dungeon-prizes.type';

const lineOf = (setting: BlockSetting, { id, label }: SettingPlace): Text => {
  const { way, which } = settingOfPlace(setting, id) as PrizeSetting;
  return msg('randomizer-world:block.prizes.preview', {
    way,
    get place() { return optionText(label); },
    get prize() { return PRIZE_CHOICES.filter(({ value }) => value === which).map((choice) => optionText(choice.label)).join(''); },
  });
};

const prizePreview = (setting: BlockSetting): readonly Text[] => {
  if (isLedOff({ lead: 'shuffle' }, setting)) return [msg('randomizer-world:block.prizes.preview.off')];
  const settled = PRIZE_SETTING_PLACES.filter(({ id }) => settingOfPlace(setting, id).way !== 'by-seed');
  return [
    msg('randomizer-world:block.prizes.preview.mixed', {
      count: PRIZE_SETTING_PLACES.length - settled.length, alike: setting.common.alike === true ? 'yes' : 'no',
    }),
    ...settled.map((place) => lineOf(setting, place)),
  ];
};

export { prizePreview };
