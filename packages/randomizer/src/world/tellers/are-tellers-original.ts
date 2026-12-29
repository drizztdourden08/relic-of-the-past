/* @layer shared-game @kind logic */
import { settingOfPlace } from '../setting-pattern';
import { sellsOnlyReadings } from './sells-only-readings';
import { TELLER_PLACES } from './teller-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { TellerSetting } from './teller.type';

const areTellersOriginal = (setting: BlockSetting): boolean =>
  TELLER_PLACES.every(({ id }) => sellsOnlyReadings(settingOfPlace(setting, id) as TellerSetting));

export { areTellersOriginal };
