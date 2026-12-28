/* @layer renderer-components @kind logic */
import type { TableColumn } from '@drizztdourden08/tessera/data';
import type { PackLanguage } from '@rotp/languages';
import {
  CATEGORY_WIDTH, LABEL_WIDTH, LANGUAGE_WIDTH, MOST_GROWING, TOOLS_PATH, TOOLS_WIDTH, VALUE_PATH,
} from '../PackTable.constants';

const languageColumn = ({ key }: PackLanguage, grow: boolean): TableColumn => (
  grow ? { path: `${VALUE_PATH}${key}`, grow } : { path: `${VALUE_PATH}${key}`, width: LANGUAGE_WIDTH }
);

const packColumns = (languages: PackLanguage[], hasTools: boolean): TableColumn[] => {
  const grow = languages.length <= MOST_GROWING;
  return [
    { path: 'label', width: LABEL_WIDTH },
    ...languages.map((language) => languageColumn(language, grow)),
    { path: 'category', width: CATEGORY_WIDTH },
    ...(hasTools ? [{ path: TOOLS_PATH, width: TOOLS_WIDTH }] : []),
  ];
};

export { packColumns };
