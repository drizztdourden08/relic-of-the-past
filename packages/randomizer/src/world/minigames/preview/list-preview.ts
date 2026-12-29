/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../../options/option-text';
import { settingOfPlace } from '../../setting-pattern';
import type { BlockSetting, SettingPlace } from '../../setting-pattern';
import type { ChestSetting, DiggingSetting } from '../blocks/block-fields.type';
import type { MinigameId } from '../minigame.type';
import { pricePreview } from './price-preview';
import { roundsOf } from './rounds-of';

const lineOf = ({ id, label }: SettingPlace, setting: BlockSetting): Text => {
  const values = settingOfPlace(setting, id) as ChestSetting & DiggingSetting;
  const { way, items, percent, at, latest, chests, seconds } = values;
  const last = way === 'sure' ? Math.max(at[1], at[0] + items - 1) : Math.max(latest, items);
  return msg('randomizer-world:block.minigame.preview.list', {
    way, items, percent, from: at[0], to: last, rounds: roundsOf(id as MinigameId, last, { chests, seconds }),
    get place() { return optionText(label); },
    get price() { return optionText(pricePreview(values)); },
  });
};

const listPreview = (places: readonly SettingPlace[]) => (setting: BlockSetting): readonly Text[] =>
  places.map((place) => lineOf(place, setting));

export { listPreview };
