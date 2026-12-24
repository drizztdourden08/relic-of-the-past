/* @layer renderer-components @kind component */
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { isWords, wordsInMode } from '@app/hud-layout-editing/words-text';
import { TextValueField } from './TextValueField';
import { WordsField } from './WordsField';
import type { TextWordsFieldProps } from './TextWordsField.type';

const TextWordsFieldBody = (props: TextWordsFieldProps) => {
  const t = useT();
  const { value, onChange, scope, insideRepeat } = props;

  if (typeof value === 'object' && isWords(value)) {
    return (
      <WordsField
        required
        label={t('hud-editor:text-value-field.label.value')}
        value={value}
        onChange={(next) => onChange(next ?? '')}
        insideRepeat={insideRepeat}
      />
    );
  }
  return (
    <Box className="hud-inspect__group">
      <TextValueField value={value} onChange={onChange} scope={scope} insideRepeat={insideRepeat} />
      {typeof value === 'string' && (
        <Button size="sm" variant="ghost" onClick={() => onChange(wordsInMode('each', value))}>
          {t('hud-editor:text-content.translate')}
        </Button>
      )}
    </Box>
  );
};

export { TextWordsFieldBody };
