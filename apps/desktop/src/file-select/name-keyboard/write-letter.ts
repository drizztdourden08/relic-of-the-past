/* @layer renderer-hud @kind logic */
import { nameEntry } from '@rotp/game-core';
import type { FilesView } from '../file-select.type';
import { letterWords } from './letter-words';

const writeLetter = ({ grid, language }: FilesView, letter: string): boolean => {
  if (!grid) return false;
  const words = letterWords(grid, language);
  const word = words.get(letter) ?? words.get(letter.toUpperCase()) ?? words.get(letter.toLowerCase());
  return word !== undefined && nameEntry.write(word);
};

export { writeLetter };
