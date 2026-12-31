/* @layer renderer-hud @kind logic */
import type { FileSelectFrame } from '@rotp/game-core';
import type { FilesPageId } from './file-select.type';

const chosenFile = (page: FilesPageId, { source, erased, named }: FileSelectFrame): number => {
  if (page === 'copy-to' || page === 'copy-question') return source;
  if (page === 'erase-question') return erased;
  return page === 'name' || page === 'keyboard' ? named : -1;
};

export { chosenFile };
