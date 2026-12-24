/* @layer renderer-components @kind component */
import { InputSlot } from './InputSlot';
import { ColorFieldBody } from './ColorFieldBody';
import { SLOT_KINDS } from './InputSlot/InputSlot.constants';
import type { ColorFieldProps } from './ColorField.type';

const isPlainColor = (sample: unknown): boolean => typeof sample === 'string';

const ColorField = (props: ColorFieldProps) => {
  const { label, value, onChange } = props;

  return (
    <InputSlot
      kinds={SLOT_KINDS.color} label={label} value={value} accepts={isPlainColor}
      onChange={(next) => onChange(next as ColorFieldProps['value'])}
    >
      <ColorFieldBody {...props} />
    </InputSlot>
  );
};

export { ColorField };
