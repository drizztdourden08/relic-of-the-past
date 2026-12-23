/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { useNamesWords } from '@app/language-editor/behavior/names';
import { TOOLS_PATH, VALUE_PATH } from '../PackTable.constants';
import type { PackCellProps } from '../PackTable.type';
import { PackLabelCell } from './PackLabelCell';
import { PackRemoveCell } from './PackRemoveCell';
import { PackValueCell } from './PackValueCell';

const PackCell = ({ row, path, languages, defaultOf, readOnly, onChange }: PackCellProps) => {
  const { categories } = useNamesWords().list;
  if (path === 'label') return <PackLabelCell row={row} readOnly={readOnly} onChange={onChange} />;
  if (path === 'category') return <Text as="span" variant="caption" tone="muted">{categories[row.category]}</Text>;
  if (path === TOOLS_PATH) return row.custom ? <PackRemoveCell row={row} onChange={onChange} /> : null;

  const language = languages.find(({ key }) => path === `${VALUE_PATH}${key}`);
  if (!language) return null;
  const original = defaultOf(language, row.key);
  return <PackValueCell row={row} language={language} original={original} readOnly={readOnly} onChange={onChange} />;
};

export { PackCell };
