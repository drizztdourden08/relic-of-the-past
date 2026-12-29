/* @layer shared-game @kind logic */
import { FAMILY_BY_CHOICE } from '../dungeon-items/dungeon-item-choices.constants';
import { settingOfPlace, settingOfValues } from '../setting-pattern';
import { BOSS_PLACES } from './boss-places.constants';
import { BOSS_SPOT_BLOCK } from './boss-spot-block.constants';
import type { PartialOptionValues } from '../options.type';
import type { BossSpots } from './boss-spots.type';

const bossSpotsOf = (values: PartialOptionValues): BossSpots => {
  const setting = settingOfValues(BOSS_SPOT_BLOCK, values);
  const spots = BOSS_PLACES.map(({ id, location }) => ({ location, ...settingOfPlace(setting, id) }));
  return {
    refused: new Map(spots
      .filter(({ reward, refused }) => reward !== 'container' && refused.length > 0)
      .map(({ location, refused }) => [location, new Set(refused.flatMap((kind) => FAMILY_BY_CHOICE[kind] ?? []))])),
    containers: spots.filter(({ reward }) => reward === 'container').map(({ location }) => location),
  };
};

export { bossSpotsOf };
