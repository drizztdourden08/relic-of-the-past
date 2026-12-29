/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SharedPlaceKey } from '@rotp/game-data';
import { POND_IDS } from '@rotp/randomizer';
import { textOf } from '@app/shell/text-bridge';

const sharedPlaceName = (place: SharedPlaceKey): string => {
  const pond = POND_IDS.find((id) => place === `pond:${id}`);
  return pond === undefined ? place : textOf(msg(`randomizer-rotp:pond.name.${pond}`));
};

export { sharedPlaceName };
