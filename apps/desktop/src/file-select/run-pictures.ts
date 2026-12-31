/* @layer renderer-hud @kind logic */
import { wasmFileSelectRuns, wasmGetFileSelectRun } from '@rotp/game-core';
import { FILE_KINDS } from './file-select.constants';
import { pictureToUrl } from './picture-to-url';
import { STEP_FRAMES } from './run-step.constants';

const runPictures = (): string[][] => {
  if (!wasmFileSelectRuns()) return [];
  return FILE_KINDS.map((_, file) => STEP_FRAMES.map((_frames, step) => {
    const picture = wasmGetFileSelectRun(file, step);
    return picture ? pictureToUrl(picture) : '';
  }));
};

export { runPictures };
