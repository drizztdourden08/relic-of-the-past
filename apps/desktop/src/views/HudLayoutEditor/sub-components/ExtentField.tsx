/* @layer renderer-components @kind component */
import { ExtentFieldBody } from './ExtentFieldBody';
import { InputSlot } from './InputSlot';
import { SLOT_KINDS } from './InputSlot/InputSlot.constants';
import type { ExtentFieldProps } from './ExtentField.type';

const ExtentField = (props: ExtentFieldProps) => {
  const { label, value, onChange } = props;

  return (
    <InputSlot
      kinds={SLOT_KINDS.extent} label={label} value={value}
      onChange={(next) => onChange(next as ExtentFieldProps['value'])}
    >
      <ExtentFieldBody {...props} />
    </InputSlot>
  );
};

export { ExtentField };
