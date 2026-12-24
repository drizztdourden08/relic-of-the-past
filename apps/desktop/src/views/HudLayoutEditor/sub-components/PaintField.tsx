/* @layer renderer-components @kind component */
import { InputSlot } from './InputSlot';
import { PaintFieldBody } from './PaintFieldBody';
import { SLOT_KINDS } from './InputSlot/InputSlot.constants';
import type { PaintFieldProps } from './PaintField.type';

const PaintField = (props: PaintFieldProps) => {
  const { label, value, onChange } = props;

  return (
    <InputSlot kinds={SLOT_KINDS.color} label={label ?? ''} value={value} onChange={(next) => onChange(next as PaintFieldProps['value'])} keepInner={typeof value !== 'string'}>
      <PaintFieldBody {...props} />
    </InputSlot>
  );
};

export { PaintField };
