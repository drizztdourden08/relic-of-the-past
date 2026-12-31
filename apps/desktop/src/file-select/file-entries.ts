/* @layer renderer-hud @kind logic */
import { nameOfWords } from '@rotp/game-core';
import type { HudMenuEntry } from '@rotp/hud';
import { fileNumbers } from './file-numbers';
import type { FilesView } from './file-select.type';
import { heroPicture } from './hero-picture';

const fileEntries = (view: FilesView): HudMenuEntry[] => view.frame.files.map((file, k) => ({
  id: `file-${k + 1}`,
  numbers: fileNumbers(view.page, view.frame, file, k),
  texts: file.isUsed ? { name: nameOfWords(file.name, view.language), picture: heroPicture(view, k) } : { name: '', picture: '' },
}));

export { fileEntries };
