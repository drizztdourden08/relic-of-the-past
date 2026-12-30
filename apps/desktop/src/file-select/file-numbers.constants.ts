/* @layer renderer-hud @kind constants */
import type { FilesPageId } from './file-select.type';

const ASKING: ReadonlySet<FilesPageId> = new Set(['copy-question', 'erase-question']);

export { ASKING };
