/* @layer renderer-components @kind logic */
import type { BlockSetting, FieldValue } from '@rotp/randomizer';

interface PlaceFieldEdit {
  place: string;
  field: string;
  value: FieldValue;
}

const withPlaceField = (setting: BlockSetting, { place, field, value }: PlaceFieldEdit): BlockSetting => ({
  ...setting,
  places: { ...setting.places, [place]: { ...setting.places[place], [field]: value } },
});

export { withPlaceField };
