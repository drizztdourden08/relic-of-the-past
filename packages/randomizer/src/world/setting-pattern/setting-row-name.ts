/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import type { SettingBlock, SettingPlace } from './setting-block.type';

interface RowNameParts {
  block: SettingBlock;
  place?: SettingPlace;
  field: Text;
  part?: Text;
}

/** One template names every row: the block, then the place, the field and its part. */
const settingRowName = ({ block, place, field, part }: RowNameParts): Text => {
  const names = {
    get block() { return optionText(block.label); },
    get place() { return place === undefined ? '' : optionText(place.label); },
    get field() { return optionText(field); },
    get part() { return part === undefined ? '' : optionText(part); },
  };
  if (place === undefined || block.places.length < 2) {
    return part === undefined ? msg('randomizer-world:tpl.setting.row', names) : msg('randomizer-world:tpl.setting.rowPart', names);
  }
  return part === undefined ? msg('randomizer-world:tpl.setting.place', names) : msg('randomizer-world:tpl.setting.placePart', names);
};

export { settingRowName };
