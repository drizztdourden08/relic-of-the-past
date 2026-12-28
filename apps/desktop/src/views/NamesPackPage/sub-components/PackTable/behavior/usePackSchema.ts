/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { FieldDescriptor } from '@drizztdourden08/tessera/data';
import type { PackLanguage } from '@rotp/languages';
import { useNamesWords } from '@app/language-editor/behavior/names';
import { TOOLS_PATH, VALUE_PATH } from '../PackTable.constants';

const usePackSchema = (languages: PackLanguage[]): FieldDescriptor[] => {
  const t = useT();
  const { list } = useNamesWords();

  return useMemo(() => [
    { path: 'label', label: list.name, kind: 'string', optional: false },
    ...languages.map(({ key, label }): FieldDescriptor => (
      { path: `${VALUE_PATH}${key}`, label, kind: 'string', optional: true }
    )),
    { path: 'category', label: list.category, kind: 'string', optional: false },
    { path: TOOLS_PATH, label: t('language-names:page.remove'), kind: 'string', optional: true },
  ], [t, list, languages]);
};

export { usePackSchema };
