/* @layer renderer-hud @kind logic */
import { letterOfWord, nameEntry } from '@rotp/game-core';
import type { FilesView } from '../file-select.type';
import { letterWords } from './letter-words';
import { markedLetter } from './marked-letter';

const markLetter = ({ grid, language, frame }: FilesView, mark: string): void => {
  const before = frame.files[frame.named]?.name[frame.box - 1];
  if (!grid || before === undefined) return;
  const next = markedLetter(mark, letterOfWord(before, language));
  const word = next === null ? undefined : letterWords(grid, language).get(next);
  if (word !== undefined && nameEntry.erase()) nameEntry.write(word);
};

export { markLetter };
