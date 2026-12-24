/* @layer renderer-app @kind logic */
import type { IndexEntry, ScreenTree } from '@drizztdourden08/brock-react';
import { searchWordsFor } from './search-words-for';

const entryWithWords = (entry: IndexEntry): IndexEntry => {
  const words = searchWordsFor(entry.id);
  return words === undefined ? entry : { ...entry, keywords: [...entry.keywords, words] };
};

const withSearchWords = (tree: ScreenTree): ScreenTree => ({ ...tree, search: tree.search.map(entryWithWords) });

export { withSearchWords };
