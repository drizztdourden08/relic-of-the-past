/* @layer renderer-components @kind component */
import { TextInput } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { WordsInsert } from './WordsInsert';
import { WordsPerLanguage } from './WordsPerLanguage';
import { KEY_SAMPLE } from '../WordsField.constants';
import type { WordsFieldProps } from '../WordsField.type';

const WordsBody = (props: WordsFieldProps) => {
  const t = useT();
  const { label, value = '', onChange, insideRepeat } = props;

  if (typeof value === 'string') {
    return (
      <>
        <TextInput
          size="sm"
          value={value}
          aria-label={label}
          onChange={(event) => onChange(event.target.value)}
        />
        <WordsInsert insideRepeat={insideRepeat} onInsert={(added) => onChange(`${value}${added}`)} />
      </>
    );
  }
  if ('words' in value) return <WordsPerLanguage label={label} words={value.words} onChange={onChange} />;
  return (
    <TextInput
      size="sm"
      mono
      value={value.key}
      placeholder={KEY_SAMPLE}
      aria-label={t('hud-editor:words.key-of', { label })}
      onChange={(event) => onChange({ key: event.target.value })}
    />
  );
};

export { WordsBody };
