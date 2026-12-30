/* @layer renderer-hud @kind logic */
import { wasmGetFileSelect, wasmGetNameGrid } from '@rotp/game-core';
import type { FileSelectFrame } from '@rotp/game-core';
import { createFilePictures } from './create-file-pictures';
import type { FilesPageId, FilesView } from './file-select.type';
import { pageOf } from './page-of';

const createFilesReader = (languageNow: () => string | null): (() => FilesView | null) => {
  const pictures = createFilePictures();
  let key = '';
  let view: FilesView | null = null;

  const read = (page: FilesPageId, frame: FileSelectFrame): FilesView | null => {
    const taken = pictures.read(frame);
    const grid = page === 'name' ? wasmGetNameGrid() : null;
    const language = frame.hasTileLetters ? languageNow() : null;
    const seen = JSON.stringify([frame, taken.revision, grid?.rows ?? 0, language]);
    if (seen !== key) view = { page, frame, grid, language, pictures: taken.pictures };
    key = seen;
    return view;
  };

  return () => {
    const frame = wasmGetFileSelect();
    const page = frame && pageOf(frame);
    return frame && page ? read(page, frame) : view;
  };
};

export { createFilesReader };
