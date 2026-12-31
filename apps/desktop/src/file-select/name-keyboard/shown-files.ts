/* @layer renderer-hud @kind logic */
import type { FilesView } from '../file-select.type';
import type { KeyboardState } from './name-keyboard.type';

const shownFiles = (view: FilesView, keyboard: KeyboardState | null): FilesView => (
  view.page === 'name' && keyboard ? { ...view, page: 'keyboard', keyboard } : view
);

export { shownFiles };
