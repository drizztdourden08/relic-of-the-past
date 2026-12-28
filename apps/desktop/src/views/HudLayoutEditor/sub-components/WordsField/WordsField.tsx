/* @layer renderer-components @kind component */
import { InputSlot } from '../InputSlot';
import { WordsFieldBody } from './sub-components/WordsFieldBody';
import { SLOT_KINDS } from '../InputSlot/InputSlot.constants';
import type { WordsFieldProps } from './WordsField.type';

const WordsField = (props: WordsFieldProps) => {
  const { label, value, onChange } = props;

  return (
    <InputSlot
      kinds={SLOT_KINDS.text} label={label} value={value}
      onChange={(next) => onChange(next as WordsFieldProps['value'])}
    >
      <WordsFieldBody {...props} />
    </InputSlot>
  );
};

export { WordsField };
