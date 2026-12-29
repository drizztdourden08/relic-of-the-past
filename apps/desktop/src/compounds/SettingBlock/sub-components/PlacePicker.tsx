/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Select, Tabs } from '@drizztdourden08/tessera/primitives';
import { PLACE_TAB_LIMIT } from '../SettingBlock.constants';
import type { PlacePickerProps } from '../SettingBlock.type';

const PlacePicker = ({ places, place, onChange }: PlacePickerProps) => {
  const t = useT();
  const text = useText();
  if (places.length <= PLACE_TAB_LIMIT) {
    return <Tabs tabs={places.map(({ id, label }) => ({ id, label: text(label) }))} activeTab={place} onTabChange={onChange} />;
  }
  return (
    <Select
      size="sm"
      aria-label={t('compounds:setting-block.place')}
      value={place}
      options={places.map(({ id, label }) => ({ value: id, label: text(label) }))}
      onChange={onChange}
    />
  );
};

export { PlacePicker };
