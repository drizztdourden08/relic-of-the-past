/* @layer renderer-hud @kind logic */
import { NO_FILES_PAGE, NO_MAP_PAGE } from '@rotp/hud';
import type { HudMenuData, Size } from '@rotp/hud';
import { START_PLACES } from './file-select.constants';
import { chosenFile } from './chosen-file';
import { fileEntries } from './file-entries';
import { nameEntries } from './name-entries';
import type { FilesView } from './file-select.type';

const cursorLine = ({ page, frame }: FilesView): number => (page === 'start-from' ? frame.startChoice : frame.cursor);

const filesMenuData = (view: FilesView, size: Size, scope: Readonly<Record<string, number>>): HudMenuData => {
  const { page, frame, pictures } = view;
  const files = fileEntries(view);
  const { letters, boxes, numbers } = page === 'name' ? nameEntries(view) : { letters: [], boxes: [], numbers: {} };
  const asked = chosenFile(page, frame);
  const target = page === 'copy-question' ? files[frame.target] : undefined;
  return {
    lists: {
      'save-files': files,
      letters,
      'name-boxes': boxes,
      'start-places': START_PLACES.slice(0, frame.startPlaces).map((id, index) => ({
        id, numbers: { file_line: index, active: 1, here: index === frame.startChoice ? 1 : 0 }, texts: {},
      })),
    },
    numbers: {
      ...scope, ...NO_MAP_PAGE, ...NO_FILES_PAGE, ...numbers,
      cursor_line: cursorLine(view),
      file_asked: asked + 1,
      file_target: target?.numbers.file_number ?? 0,
      target_owned: target?.numbers.owned ?? 0,
      view_wide: size.w,
      view_tall: size.h,
    },
    texts: {
      'file.name': files[asked]?.texts.name ?? '', 'target.name': target?.texts.name ?? '',
      'fairy.up': pictures.fairyUp, 'fairy.down': pictures.fairyDown,
    },
  };
};

export { filesMenuData };
