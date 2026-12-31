/* @layer renderer-hud @kind constants */
import type { FilesPageId } from './file-select.type';

const PAGES: ReadonlySet<string> = new Set<FilesPageId>([
  'files', 'copy-from', 'copy-to', 'copy-question', 'erase-from', 'erase-question', 'name', 'keyboard', 'start-from', 'new-game', 'new-game-refused',
]);

export { PAGES };
