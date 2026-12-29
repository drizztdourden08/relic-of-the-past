/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../setting-pattern';
import { HELP_CHOICES } from './teller-choices.constants';
import { TELLER_PLACES } from './teller-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { TellerSetting } from './teller.type';

const tellerPreview = (setting: BlockSetting): readonly Text[] =>
  (setting.shared ? [SHARED_PLACE] : TELLER_PLACES).map(({ id, label }) => {
    const { sells } = settingOfPlace(setting, id) as TellerSetting;
    const sold = HELP_CHOICES.filter(({ value }) => sells.includes(value));
    return msg('randomizer-world:block.tellers.preview', {
      count: sold.length,
      get place() { return optionText(label); },
      get help() { return sold.map((choice) => optionText(choice.label)).join(', '); },
    });
  });

export { tellerPreview };
