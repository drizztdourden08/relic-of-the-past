/* @layer renderer-hud @kind logic */
import { wasmGetFileSelect, wasmGetNameGrid } from '@rotp/game-core';
import { createFilePictures } from './create-file-pictures';
import type { FilesView } from './file-select.type';
import { pageOf } from './page-of';

const createFilesReader = (languageNow: () => string | null): (() => FilesView | null) => {
  const pictures = createFilePictures();
  let last: { key: string; view: FilesView } | null = null;

  return () => {
    const frame = wasmGetFileSelect();
    const page = frame && pageOf(frame);
    if (!frame || !page) return last?.view ?? null;
    const taken = pictures.read(frame);
    const grid = page === 'name' ? wasmGetNameGrid() : null;
    const language = frame.hasTileLetters ? languageNow() : null;
    const key = JSON.stringify([frame, taken.revision, grid?.rows ?? 0, language]);
    if (last?.key === key) return last.view;
    last = { key, view: { page, frame, grid, language, pictures: taken.pictures } };
    return last.view;
  };
};

export { createFilesReader };
