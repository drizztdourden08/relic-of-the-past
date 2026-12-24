/* @layer renderer-components @kind constants */
import type { PackContentsWords } from '../../views/PackContents';
import { ENGLISH_CHARACTER_WORDS } from './english-character-words.constants';
import { ENGLISH_HUD_WORDS } from './english-hud-words.constants';
import { ENGLISH_LANGUAGE_WORDS } from './english-language-words.constants';
import { ENGLISH_NAMES_WORDS } from './english-names-words.constants';
import { englishProblem } from './english-problem';
import { ENGLISH_TRACK_WORDS } from './english-track-words.constants';

const ENGLISH_PACK_WORDS: PackContentsWords & { highlight: string } = {
  reading: 'Reading the pack...',
  readProblem: (cause) => englishProblem(cause, 'The pack could not be read.'),
  playProblem: (cause) => englishProblem(cause, 'This file could not be played.'),
  tracks: ENGLISH_TRACK_WORDS,
  character: ENGLISH_CHARACTER_WORDS,
  language: ENGLISH_LANGUAGE_WORDS,
  names: ENGLISH_NAMES_WORDS,
  hud: ENGLISH_HUD_WORDS,
  highlight: 'Sentri, the Relic of the Past mascot, pulls a shop bag in with its hookshot',
};

export { ENGLISH_PACK_WORDS };
