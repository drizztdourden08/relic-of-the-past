/* @layer renderer-hud @kind logic */
import { lettersOfWords } from '@rotp/game-core';
import type { HudMenuEntry } from '@rotp/hud';
import type { FilesView } from './file-select.type';

const nameBoxes = ({ frame, language }: FilesView): HudMenuEntry[] => (
  lettersOfWords(frame.files[frame.named]?.name ?? [], language).map((letter, index) => ({
    id: `box-${index + 1}`, numbers: { here: index === frame.box ? 1 : 0 }, texts: { name: letter.trim() },
  }))
);

export { nameBoxes };
