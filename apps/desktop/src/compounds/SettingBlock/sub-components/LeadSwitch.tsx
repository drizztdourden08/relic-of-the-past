/* @layer renderer-components @kind component */
import type { FieldValue } from '@rotp/randomizer';
import { withCommonField } from '../behavior/with-common-field';
import { FieldList } from './FieldList';
import type { BlockPartProps } from '../SettingBlock.type';

const LeadSwitch = ({ block, setting, onChange }: BlockPartProps) => {
  const { lead, common } = block;
  const field = lead === undefined ? undefined : common?.[lead];
  if (lead === undefined || field === undefined) return null;
  return (
    <FieldList
      fields={{ [lead]: field }}
      values={setting.common}
      onChange={onChange === undefined ? undefined : (id: string, value: FieldValue) => onChange(withCommonField(setting, id, value))}
    />
  );
};

export { LeadSwitch };
