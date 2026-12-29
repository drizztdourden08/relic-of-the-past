/* @layer renderer-components @kind logic */
import type { BlockSetting } from '@rotp/randomizer';
import type { PlaceFieldEdit } from './with-place-field.type';

const withPlaceField = (setting: BlockSetting, { place, field, value }: PlaceFieldEdit): BlockSetting => ({
  ...setting,
  places: { ...setting.places, [place]: { ...setting.places[place], [field]: value } },
});

export { withPlaceField };
