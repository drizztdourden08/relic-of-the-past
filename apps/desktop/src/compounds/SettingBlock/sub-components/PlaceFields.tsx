/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, Toggle } from '@drizztdourden08/tessera/primitives';
import { ValueTag } from '@drizztdourden08/tessera/composites';
import { SHARED_PLACE, settingOfPlace } from '@rotp/randomizer';
import { withPlaceField } from '../behavior/with-place-field';
import { withShared } from '../behavior/with-shared';
import { FieldList } from './FieldList';
import { PlacePicker } from './PlacePicker';
import type { PlaceFieldsProps } from '../SettingBlock.type';

const PlaceFields = ({ block, setting, onChange }: PlaceFieldsProps) => {
  const t = useT();
  const { places, fields } = block;
  const [picked, setPicked] = useState(places[0]?.id ?? SHARED_PLACE.id);
  const several = places.length > 1;
  const place = setting.shared ? SHARED_PLACE.id : picked;
  const shareLabel = t('compounds:setting-block.shared');

  return (
    <>
      {several && (
        <Box className="setting-block__head">
          {onChange === undefined ? <ValueTag label={shareLabel} value={setting.shared} /> : (
            <Toggle checked={setting.shared} label={shareLabel} onChange={(shared) => onChange(withShared(setting, shared))} />
          )}
          {!setting.shared && <PlacePicker places={places} place={picked} onChange={setPicked} />}
        </Box>
      )}
      <FieldList
        key={place}
        fields={fields}
        values={settingOfPlace(setting, place)}
        onChange={onChange === undefined ? undefined : (field, value) => onChange(withPlaceField(setting, { place, field, value }))}
      />
    </>
  );
};

export { PlaceFields };
