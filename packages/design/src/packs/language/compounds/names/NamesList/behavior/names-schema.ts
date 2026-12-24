/* @layer renderer-components @kind logic */
import type { FieldDescriptor } from '@drizztdourden08/tessera/data';
import type { NamesListWords } from '../NamesList.type';

const namesSchema = (words: NamesListWords): FieldDescriptor[] => [
  { path: 'label', label: words.name, kind: 'string', optional: false },
  { path: 'value', label: words.value, kind: 'string', optional: false },
  { path: 'category', label: words.category, kind: 'string', optional: false },
  { path: 'menu', label: words.menu, kind: 'string', optional: true },
  { path: 'lines', label: words.uses, kind: 'number', optional: false },
  { path: 'state', label: words.state, kind: 'string', optional: false },
];

export { namesSchema };
