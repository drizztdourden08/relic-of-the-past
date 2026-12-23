/* @layer renderer-components @kind constants */
import type { EntryViewMode } from '../../behavior/language-behavior.type';
import type { NamesListWords } from '../names';

const MODES_WITH_FONT: readonly EntryViewMode[] = ['read', 'preview'];
const MODES_WITHOUT_FONT: readonly EntryViewMode[] = ['read'];

const NO_PROBLEMS: ReadonlySet<string> = new Set<string>();

const NAME_WORDS: NamesListWords = {
  name: 'Name',
  category: 'Category',
  value: 'Value',
  menu: 'Menu',
  uses: 'Uses',
  state: 'State',
  empty: 'No name matches',
  categories: {
    character: 'Character',
    item: 'Item',
    place: 'Place',
    creature: 'Creature',
    term: 'Term',
    custom: 'Custom',
  },
  states: {
    original: 'Original', changed: 'Changed', problem: 'Problem', unused: 'Not used', absent: 'Not in the text',
  },
  was: (text) => `was ${text}`,
  usesOf: (lines, slots) => (slots > 0 ? `${lines} lines, ${slots} menu` : `${lines} lines`),
};

const NAME_FILTER = { category: 'all', changed: false, problem: false, unused: false };

export { MODES_WITH_FONT, MODES_WITHOUT_FONT, NAME_FILTER, NAME_WORDS, NO_PROBLEMS };
