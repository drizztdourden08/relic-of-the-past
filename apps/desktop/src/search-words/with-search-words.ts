/* @layer renderer-app @kind logic */
import type { IndexEntry, ScreenTree } from '@drizztdourden08/brock-react';
import { searchWordsFor } from './search-words-for';
import { SECOND_PLACES } from './second-places.constants';

const entryWithWords = (entry: IndexEntry): IndexEntry => {
  const words = searchWordsFor(entry.id);
  return words === undefined ? entry : { ...entry, keywords: [...entry.keywords, words] };
};

const isFirstPlace = ({ target }: IndexEntry): boolean => target === undefined || !SECOND_PLACES.has(target.route);

const withSearchWords = (tree: ScreenTree): ScreenTree => ({ ...tree, search: tree.search.filter(isFirstPlace).map(entryWithWords) });

export { withSearchWords };
