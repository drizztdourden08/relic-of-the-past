/* @layer renderer-components @kind component */
import { isWords } from '@app/hud-layout-editing/words-text';
import { WordsField } from '../../WordsField';
import type { FieldControlProps } from '../SchemaFields.type';

const WordsControl = (props: FieldControlProps) => {
  const { field, label, hint, value, onChange, insideRepeat } = props;

  return (
    <WordsField
      label={label}
      hint={hint}
      value={isWords(value) ? value : undefined}
      onChange={onChange}
      required={field.required}
      insideRepeat={insideRepeat}
    />
  );
};

export { WordsControl };
