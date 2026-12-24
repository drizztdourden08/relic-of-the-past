/* @layer renderer-components @kind component */
import { InputSlot } from './InputSlot';
import { PictureFieldBody } from './PictureFieldBody';
import { SLOT_KINDS } from './InputSlot/InputSlot.constants';
import type { PictureFieldProps } from './PictureField.type';

const PictureField = (props: PictureFieldProps) => {
  const { label, value, onChange } = props;

  return (
    <InputSlot
      kinds={SLOT_KINDS.picture} label={label} value={value}
      onChange={(next) => onChange(next as PictureFieldProps['value'])}
    >
      <PictureFieldBody {...props} />
    </InputSlot>
  );
};

export { PictureField };
