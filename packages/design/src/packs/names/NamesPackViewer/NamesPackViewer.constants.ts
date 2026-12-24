/* @layer renderer-components @kind constants */
import type { NamesPackViewerWords } from './NamesPackViewer.type';

const ENGLISH_WORDS: NamesPackViewerWords = {
  list: 'Names',
  language: 'Language',
  empty: 'This names pack holds no names.',
  same: 'same as the game',
  added: (label) => `${label}, a new name`,
  changed: (original) => `was ${original}`,
  menuOnly: (original) => `menu only, the lines keep ${original}`,
};

export { ENGLISH_WORDS };
