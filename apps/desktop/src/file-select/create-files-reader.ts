/* @layer renderer-hud @kind logic */
import { wasmGetFileSelect, wasmGetNameGrid } from '@rotp/game-core';
import type { FileSelectFrame } from '@rotp/game-core';
import type { FilesPageId, FilesView, PictureTaker } from './file-select.type';
import { pageOf } from './page-of';
import { runStep } from './run-step';

const createFilesReader = (pictures: PictureTaker, languageNow: () => string | null): (() => FilesView | null) => {
  let key = '';
  let view: FilesView | null = null;

  const read = (page: FilesPageId, frame: FileSelectFrame): FilesView | null => {
    const taken = pictures.read(frame);
    const grid = page === 'name' ? wasmGetNameGrid() : null;
    const language = frame.hasTileLetters ? languageNow() : null;
    const step = taken.pictures.runs.length > 0 ? runStep(performance.now()) : undefined;
    const seen = JSON.stringify([frame, taken.revision, grid?.rows ?? 0, language, step]);
    if (seen !== key) view = { page, frame, grid, language, pictures: taken.pictures, runStep: step };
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
