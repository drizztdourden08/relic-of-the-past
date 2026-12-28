/* @layer renderer-components @kind component */
import { Box, Field, Flex, Icon, IconButton, Select, TextInput } from '@drizztdourden08/tessera/primitives';
import { useLocale, useT } from '@drizztdourden08/brock-react';
import { languageName } from '@app/hud-layout-editing/words-text';
import { WORDS_LANGUAGES } from '../WordsField.constants';
import type { WordsPerLanguageProps } from '../WordsField.type';

const WordsPerLanguage = (props: WordsPerLanguageProps) => {
  const t = useT();
  const { locale } = useLocale();
  const { label, words, onChange } = props;
  const { en = '', ...others } = words;
  const missing = WORDS_LANGUAGES.filter((code) => !(code in words));
  const setWord = (code: string, word: string): void => onChange({ words: { ...words, en, [code]: word } });
  const drop = (code: string): void => {
    const { [code]: _dropped, ...kept } = others;
    onChange({ words: { ...kept, en } });
  };

  return (
    <Box className="hud-inspect__group">
      {[['en', en], ...Object.entries(others)].map(([code = 'en', word = '']) => {
        const language = languageName(code, locale);
        return (
          <Field key={code} size="sm" label={language}>
            <Flex gap="2xs" align="center">
              <TextInput
                size="sm"
                value={word}
                aria-label={`${label} (${language})`}
                onChange={(event) => setWord(code, event.target.value)}
              />
              {code !== 'en' && (
                <IconButton
                  variant="ghost"
                  size="sm"
                  label={t('hud-editor:words.drop-language', { language })}
                  onClick={() => drop(code)}
                ><Icon name="x" size={14} aria-hidden /></IconButton>
              )}
            </Flex>
          </Field>
        );
      })}
      {missing.length > 0 && (
        <Select
          size="sm"
          value=""
          aria-label={t('hud-editor:words.add-language')}
          options={[
            { value: '', label: t('hud-editor:words.add-language') },
            ...missing.map((code) => ({ value: code, label: languageName(code, locale) })),
          ]}
          onChange={(code) => { if (code) setWord(code, en); }}
        />
      )}
    </Box>
  );
};

export { WordsPerLanguage };
