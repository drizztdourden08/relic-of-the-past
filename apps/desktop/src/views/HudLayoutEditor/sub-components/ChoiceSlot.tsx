/* @layer renderer-components @kind component */
import { InputSlot } from './InputSlot';
import { SLOT_KINDS } from './InputSlot/InputSlot.constants';
import type { ChoiceSlotProps } from './ChoiceSlot.type';

const ChoiceSlot = <T extends string>(props: ChoiceSlotProps<T>) => {
  const { label, value, choices, onChange, children } = props;

  return (
    <InputSlot
      kinds={SLOT_KINDS.setting} label={label} value={value}
      accepts={(sample) => choices.some((choice) => choice === sample)}
      onChange={(next) => onChange(next as T)}
    >
      {children}
    </InputSlot>
  );
};

export { ChoiceSlot };
