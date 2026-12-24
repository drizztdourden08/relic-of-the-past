/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { languageOfCode, nameCatalog } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { NEW_KEY_PATTERN, nameKeyOf, useNamesWords } from '@app/language-editor/behavior/names';
import { withLanguage } from '../edits/with-language';
import { withVariable } from '../edits/with-variable';
import type { PackEdit, PackForm } from '../NamesPackPage.type';
import { useNameCheck } from './useNameCheck';

const usePackForms = (pack: NamePack, onChange: (edit: PackEdit) => void, onAdded: () => void) => {
  const t = useT();
  const textProblem = useNameCheck();
  const { creation } = useNamesWords();
  const [form, open] = useState<PackForm>('none');
  const language = form === 'language';
  const { languages, declares } = pack;

  const words = useMemo(() => (language ? {
    ...creation,
    name: t('language-names:page.language.name'),
    key: t('language-names:page.language.code'),
    keyHint: t('language-names:key-shape'),
  } : creation), [t, creation, language]);

  const isTaken = useCallback((key: string): boolean => {
    if (language) return languages.some((one) => one.key === key);
    return Boolean(nameCatalog.find(key)) || declares.some((one) => one.key === key);
  }, [language, languages, declares]);

  const handlers = useMemo(() => ({
    keyFor: (text: string) => nameKeyOf(text, isTaken),
    keyProblem: (key: string) => {
      if (!NEW_KEY_PATTERN.test(key)) return t('language-names:key-shape');
      if (!isTaken(key)) return null;
      return language ? t('language-names:page.language.taken') : t('language-editor:names.new-taken');
    },
    textProblem,
    onAdd: (key: string, text: string) => {
      onChange((from) => (language ? withLanguage(from, languageOfCode(key, text)) : withVariable(from, key, text)));
      onAdded();
      open('none');
    },
    onCancel: () => open('none'),
  }), [t, isTaken, textProblem, language, onChange, onAdded]);

  return { form, open, words, handlers };
};

export { usePackForms };
