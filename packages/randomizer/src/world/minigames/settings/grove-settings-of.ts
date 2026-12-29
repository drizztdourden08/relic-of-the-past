/* @layer shared-game @kind logic */
import { BALL_PLACE, GROVE_BALL_BLOCK } from '../../grove/blocks/grove-ball-block.constants';
import type { GrovePlaceValues } from '../../grove/blocks/grove-fields.type';
import { GROVE_POTS_BLOCK, POTS_PLACE } from '../../grove/blocks/grove-pots-block.constants';
import type { GroveOpens } from '../../grove/grove.type';
import type { OptionValues } from '../../options.type';
import { settingOfPlace, settingOfValues } from '../../setting-pattern';
import type { PriceSetting } from '../minigame.type';
import { listGameOf } from './list-game-of';
import type { GroveGameId, ListGameSettings } from './minigame-settings.type';
import { priceSettingOf } from './price-setting-of';

interface GroveGameSetting {
  id: GroveGameId;
  opens: GroveOpens;
  list: ListGameSettings | undefined;
  price: PriceSetting | undefined;
}

const groveSettingsOf = (options: OptionValues): readonly GroveGameSetting[] => {
  const games: readonly (readonly [GroveGameId, GrovePlaceValues])[] = [
    [BALL_PLACE, settingOfPlace(settingOfValues(GROVE_BALL_BLOCK, options), BALL_PLACE)],
    [POTS_PLACE, settingOfPlace(settingOfValues(GROVE_POTS_BLOCK, options), POTS_PLACE)],
  ];
  return games.filter(([, { way }]) => way !== 'original').map(([id, values]) => ({
    id,
    opens: values.opens as GroveOpens,
    list: values.wins === 'none' ? undefined : listGameOf(id, { ...values, way: values.wins }),
    price: priceSettingOf(values, options),
  }));
};

export { groveSettingsOf };
