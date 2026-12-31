/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Disclosure } from '@drizztdourden08/tessera/primitives';
import type { FieldValue } from '@rotp/randomizer';
import { followingFields } from '../behavior/following-fields';
import { withCommonField } from '../behavior/with-common-field';
import { OPEN_PLACE_LIMIT } from '../SettingBlock.constants';
import { FieldList } from './FieldList';
import { PlaceFields } from './PlaceFields';
import type { BlockPartProps } from '../SettingBlock.type';

const SettingDetails = ({ block, setting, onChange }: BlockPartProps) => {
  const t = useT();
  const { places, fields: placeFields } = block;
  const fields = followingFields(block, setting);
  if (fields === undefined && Object.keys(placeFields).length === 0) return null;

  return (
    <Disclosure size="sm" summary={t('compounds:setting-block.details')} defaultOpen={places.length <= OPEN_PLACE_LIMIT}>
      {places.length > 0 && <PlaceFields block={block} setting={setting} onChange={onChange} />}
      {fields !== undefined && (
        <FieldList
          fields={fields}
          values={setting.common}
          onChange={onChange === undefined ? undefined : (id: string, value: FieldValue) => onChange(withCommonField(setting, id, value))}
        />
      )}
    </Disclosure>
  );
};

export { SettingDetails };
