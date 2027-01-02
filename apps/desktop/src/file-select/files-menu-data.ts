/* @layer renderer-hud @kind logic */
import { NO_FILES_PAGE, NO_MAP_PAGE } from '@rotp/hud';
import type { HudMenuData, Size } from '@rotp/hud';
import { NEW_GAME_PAGES, NO_ENTRY, START_PAGES } from './file-select.constants';
import { chosenFile } from './chosen-file';
import { fileEntries } from './file-entries';
import { nameListsOf } from './name-lists-of';
import { startEntries } from './start-entries';
import type { FilesPageId, FilesView } from './file-select.type';

const cursorLine = ({ page, frame }: FilesView): number => (START_PAGES.has(page) ? frame.startChoice : frame.cursor);

const asksNewGame = (page: FilesPageId): number => (page === NEW_GAME_PAGES.question || page === NEW_GAME_PAGES.refused ? 1 : 0);

const filesMenuData = (view: FilesView, size: Size, scope: Readonly<Record<string, number>>): HudMenuData => {
  const { page, frame, pictures } = view;
  const files = fileEntries(view);
  const { letters, boxes, numbers } = nameListsOf(view);
  const asked = chosenFile(page, frame);
  const target = page === 'copy-question' ? files[frame.target] ?? NO_ENTRY : NO_ENTRY;
  return {
    lists: {
      'save-files': files,
      letters,
      'name-boxes': boxes,
      'start-places': startEntries(frame),
    },
    numbers: {
      ...scope, ...NO_MAP_PAGE, ...NO_FILES_PAGE, ...numbers,
      cursor_line: cursorLine(view),
      file_asked: asked + 1,
      file_target: target.numbers.file_number ?? 0,
      target_owned: target.numbers.owned ?? 0,
      asks_saved: frame.asksSavedPlace ? 1 : 0,
      asks_new_game: asksNewGame(page),
      view_wide: size.w,
      view_tall: size.h,
    },
    texts: {
      'file.name': (files[asked] ?? NO_ENTRY).texts.name ?? '', 'target.name': target.texts.name ?? '',
      'fairy.up': pictures.fairyUp, 'fairy.down': pictures.fairyDown,
    },
  };
};

export { filesMenuData };
