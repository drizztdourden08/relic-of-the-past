/* @layer renderer-components @kind constants */
import type { EntryWords } from '../language/compounds/entry';
import { englishIssue } from './english-issue';
import { ENGLISH_FACT_WORDS } from './english-fact-words.constants';
import { plural } from './plural';

const ENGLISH_ENTRY_WORDS: EntryWords = {
  unknownSource: 'Source unknown',
  unsaved: 'Not saved',
  noWords: 'This line has no words.',
  close: (idLabel) => `Close ${idLabel}`,
  modes: { read: 'Read', edit: 'Edit', preview: 'Preview' },
  triggers: {
    talk: 'talk',
    sign: 'sign',
    telepathy: 'telepathy',
    'item-get': 'item found',
    menu: 'menu',
    cutscene: 'cutscene',
    system: 'system',
    'choice-cursor': 'choice cursor',
    unknown: '',
  },
  size: (blocks, lines) => `${blocks} ${blocks === 1 ? 'box' : 'boxes'}, ${plural(lines, 'line')}`,
  options: (count) => plural(count, 'option'),
  option: ({ option, entry, when }) => `option ${option} goes to #${entry}${when ? ` (${when})` : ''}`,
  fit: {
    fits: 'Fits',
    tight: 'Tight',
    over: (row, px) => `Line ${row} is ${px}px too long`,
    widest: (px, of, row) => `${px} of ${of}px on line ${row}`,
  },
  shortIssue: englishIssue,
  issue: englishIssue,
  facts: ENGLISH_FACT_WORDS,
};

export { ENGLISH_ENTRY_WORDS };
