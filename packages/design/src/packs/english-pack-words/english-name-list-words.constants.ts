/* @layer renderer-components @kind constants */
import type { NamesListWords } from '../language/compounds/names';
import { plural } from './plural';

const ENGLISH_NAME_LIST_WORDS: NamesListWords = {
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
  usesOf: (lines, slots) => `${plural(lines, 'line')}${slots > 0 ? ', menu' : ''}`,
};

export { ENGLISH_NAME_LIST_WORDS };
