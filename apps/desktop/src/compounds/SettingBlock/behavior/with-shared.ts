/* @layer renderer-components @kind logic */
import { SHARED_PLACE } from '@rotp/randomizer';
import type { BlockSetting } from '@rotp/randomizer';

const everyPlaceAsShared = ({ places }: BlockSetting): BlockSetting['places'] =>
  Object.fromEntries(Object.entries(places).map(([id, values]) => [id, places[SHARED_PLACE.id] ?? values]));

const withShared = (setting: BlockSetting, shared: boolean): BlockSetting =>
  ({ ...setting, shared, places: shared ? setting.places : everyPlaceAsShared(setting) });

export { withShared };
