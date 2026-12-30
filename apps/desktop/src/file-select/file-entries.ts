/* @layer renderer-hud @kind logic */
import { nameOfWords } from '@rotp/game-core';
import type { HudMenuEntry } from '@rotp/hud';
import { fileNumbers } from './file-numbers';
import type { FilesView } from './file-select.type';

const fileEntries = ({ page, frame, pictures, language }: FilesView): HudMenuEntry[] => frame.files.map((file, k) => ({
  id: `file-${k + 1}`,
  numbers: fileNumbers(page, frame, file, k),
  texts: file.isUsed ? { name: nameOfWords(file.name, language), picture: pictures.files[k] ?? '' } : { name: '', picture: '' },
}));

export { fileEntries };
