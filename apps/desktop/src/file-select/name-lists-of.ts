/* @layer renderer-hud @kind logic */
import { NO_NAME } from './file-select.constants';
import type { FilesView, NameLists } from './file-select.type';
import { nameEntries } from './name-entries';
import { keyboardEntries } from './name-keyboard';

const nameListsOf = (view: FilesView): NameLists => {
  if (view.page === 'keyboard') return keyboardEntries(view);
  return view.page === 'name' ? nameEntries(view) : NO_NAME;
};

export { nameListsOf };
