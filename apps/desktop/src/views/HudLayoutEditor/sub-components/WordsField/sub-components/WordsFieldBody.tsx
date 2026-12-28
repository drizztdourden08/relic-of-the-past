/* @layer renderer-components @kind component */
import { Box, Button, Field, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { useSayWords, wordsInMode, wordsModeOf } from '@app/hud-layout-editing/words-text';
import { WordsBody } from './WordsBody';
import { WORDS_MODES } from '../WordsField.constants';
import type { WordsFieldProps } from '../WordsField.type';

const WordsFieldBody = (props: WordsFieldProps) => {
  const t = useT();
  const text = useText();
  const say = useSayWords();
  const { label, hint, value, onChange, required = false } = props;

  if (value === undefined) {
    return (
      <Field size="sm" label={label} hint={hint}>
        <Button size="sm" variant="ghost" onClick={() => onChange('')}>{t('hud-editor:field.set')}</Button>
      </Field>
    );
  }
  return (
    <Field size="sm" label={label} hint={hint}>
      <Box className="hud-inspect__group">
        <SegmentedControl
          size="sm"
          aria-label={t('hud-editor:words.mode', { label })}
          value={wordsModeOf(value)}
          options={WORDS_MODES.map((mode) => ({ value: mode.value, label: text(mode.label) }))}
          onChange={(mode) => onChange(wordsInMode(mode, say(value)))}
        />
        <WordsBody {...props} />
        {!required && (
          <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>{t('hud-editor:field.clear')}</Button>
        )}
      </Box>
    </Field>
  );
};

export { WordsFieldBody };
