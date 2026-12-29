/* @layer shared-game @kind logic */
import type { OptionValues } from '../../options.type';
import { settingOfPlace, settingOfValues } from '../../setting-pattern';
import { ARCHERY_BLOCK } from '../blocks/archery-block.constants';
import { CHEST_BLOCK, CHEST_PLACES } from '../blocks/chest-block.constants';
import { DIGGING_BLOCK } from '../blocks/digging-block.constants';
import { MAZE_BLOCK } from '../blocks/maze-block.constants';
import type { MinigameId, PriceSetting } from '../minigame.type';
import { archerySettingsOf } from './archery-settings-of';
import { groveSettingsOf } from './grove-settings-of';
import { listGameOf } from './list-game-of';
import { mazeSettingsOf } from './maze-settings-of';
import type { ListGameId, ListGameSettings, MinigameSettings } from './minigame-settings.type';
import { priceSettingOf } from './price-setting-of';

const held = <K extends string, V>(entries: readonly (readonly [K, V | undefined])[]): Partial<Record<K, V>> =>
  Object.fromEntries(entries.filter(([, value]) => value !== undefined)) as Partial<Record<K, V>>;

const minigameSettingsOf = (values: OptionValues): MinigameSettings => {
  const chests = settingOfValues(CHEST_BLOCK, values);
  const digging = settingOfPlace(settingOfValues(DIGGING_BLOCK, values), 'digging');
  const archeryValues = settingOfPlace(settingOfValues(ARCHERY_BLOCK, values), 'archery');
  const archery = archerySettingsOf(archeryValues);
  const maze = mazeSettingsOf(settingOfPlace(settingOfValues(MAZE_BLOCK, values), 'maze'));
  const grove = groveSettingsOf(values);
  const chestValues = CHEST_PLACES.map(({ id }) => [id, settingOfPlace(chests, id)] as const);
  return {
    lists: held<ListGameId, ListGameSettings>([
      ...chestValues.map(([id, place]) => [id, listGameOf(id, place)] as const), ['digging', listGameOf('digging', digging)],
      ...grove.map(({ id, list }) => [id, list] as const),
    ]),
    prices: held<MinigameId, PriceSetting>([
      ...chestValues.map(([id, place]) => [id, priceSettingOf(place, values)] as const),
      ['digging', priceSettingOf(digging, values)], ['archery', priceSettingOf(archeryValues, values)],
      ...grove.map(({ id, price }) => [id, price] as const),
    ]),
    ...(archery === undefined ? {} : { archery }),
    ...(maze === undefined ? {} : { maze }),
    ...(grove.length === 0 ? {} : { opens: Object.fromEntries(grove.map(({ id, opens }) => [id, opens])) }),
  };
};

export { minigameSettingsOf };
