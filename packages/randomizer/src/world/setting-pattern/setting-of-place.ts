/* @layer shared-game @kind logic */
import { entryOf } from '../../checked-access';
import { SHARED_PLACE } from './setting-pattern.constants';
import type { BlockSetting } from './setting-block.type';
import type { SettingFields, ValuesOfFields } from './setting-field.type';

/** What counts for one place: its own setting, or the one all places share. */
const settingOfPlace = <P extends SettingFields, C extends SettingFields>(
  { shared, places }: BlockSetting<P, C>, place: string,
): ValuesOfFields<P> => entryOf(places, shared ? SHARED_PLACE.id : place);

export { settingOfPlace };
