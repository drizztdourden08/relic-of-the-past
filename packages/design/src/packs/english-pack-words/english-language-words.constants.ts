/* @layer renderer-components @kind constants */
import type { DialogueBrowserWords } from '../language/compounds/DialogueBrowser';
import { ENGLISH_ENTRY_WORDS } from './english-entry-words.constants';
import { ENGLISH_NAME_LIST_WORDS } from './english-name-list-words.constants';
import { ENGLISH_PREVIEW_WORDS } from './english-preview-words.constants';
import { plural } from './plural';

const ENGLISH_LANGUAGE_WORDS: DialogueBrowserWords = {
  dialogueTab: 'Dialogue',
  namesTab: 'Names',
  lineCount: (total) => plural(total, 'line'),
  shownCount: (shown, total) => `${shown} of ${plural(total, 'line')}`,
  searchLines: 'Search all text...',
  noLineMatches: 'No line matches',
  noDialogue: 'This set has no dialogue',
  searchNames: 'Search the names...',
  entry: ENGLISH_ENTRY_WORDS,
  preview: ENGLISH_PREVIEW_WORDS,
  nameList: ENGLISH_NAME_LIST_WORDS,
};

export { ENGLISH_LANGUAGE_WORDS };
