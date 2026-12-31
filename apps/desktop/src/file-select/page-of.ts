/* @layer renderer-hud @kind logic */
import type { FileSelectFrame } from '@rotp/game-core';
import { MODULE, NEW_GAME_PAGES, READY_AT } from './file-select.constants';
import type { FilesPageId } from './file-select.type';

const copyPage = (submodule: number): FilesPageId | null => {
  if (submodule === READY_AT.copyFrom) return 'copy-from';
  if (submodule === READY_AT.copyTo) return 'copy-to';
  return submodule === READY_AT.copyQuestion ? 'copy-question' : null;
};

const erasePage = (submodule: number): FilesPageId | null => {
  if (submodule === READY_AT.eraseFrom) return 'erase-from';
  return submodule === READY_AT.eraseQuestion ? 'erase-question' : null;
};

const startPage = (newGame: FileSelectFrame['newGame']): FilesPageId => (newGame === null ? 'start-from' : NEW_GAME_PAGES[newGame]);

const pageOf = ({ module, submodule, newGame }: Pick<FileSelectFrame, 'module' | 'submodule' | 'newGame'>): FilesPageId | null => {
  switch (module) {
    case MODULE.files: return submodule === READY_AT.files ? 'files' : null;
    case MODULE.copy: return copyPage(submodule);
    case MODULE.erase: return erasePage(submodule);
    case MODULE.name: return submodule === READY_AT.name ? 'name' : null;
    case MODULE.startFrom: return startPage(newGame);
    default: return null;
  }
};

export { pageOf };
