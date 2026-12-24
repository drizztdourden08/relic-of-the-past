/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { InputSlot } from './InputSlot';
import { SLOT_KINDS } from './InputSlot/InputSlot.constants';
import { TextWordsFieldBody } from './TextWordsFieldBody';
import type { TextWordsFieldProps } from './TextWordsField.type';

const TextWordsField = (props: TextWordsFieldProps) => {
  const t = useT();
  const { value, onChange } = props;

  return (
    <InputSlot
      kinds={SLOT_KINDS.textOrValue}
      label={t('hud-editor:text-value-field.label.value')}
      value={value}
      onChange={(next) => onChange(next as TextWordsFieldProps['value'])}
    >
      <TextWordsFieldBody {...props} />
    </InputSlot>
  );
};

export { TextWordsField };
