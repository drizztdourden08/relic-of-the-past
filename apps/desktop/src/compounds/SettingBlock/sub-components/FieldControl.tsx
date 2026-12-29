/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { ValueTag } from '@drizztdourden08/tessera/composites';
import { readoutOfField } from '../behavior/readout-of-field';
import { FIELD_CONTROLS } from './field-controls.constants';
import type { FieldControlProps } from '../SettingBlock.type';

const FieldControl = (props: FieldControlProps) => {
  const { field, value, onChange } = props;
  const text = useText();
  if (onChange === undefined) return <ValueTag value={readoutOfField(field, value, text)} />;
  const Control = FIELD_CONTROLS[field.kind];
  return <Control {...props} />;
};

export { FieldControl };
