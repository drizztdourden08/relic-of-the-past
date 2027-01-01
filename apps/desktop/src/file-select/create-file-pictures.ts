/* @layer renderer-hud @kind logic */
import { wasmFileSelectRuns, wasmGetFileSelectPicture } from '@rotp/game-core';
import type { FileSelectPictureKind } from '@rotp/game-core';
import { registerGameArt } from '@app/hud/game-art';
import { FILE_KINDS, MODULE, NO_PICTURES, PICTURE_SETTLES, READY_AT } from './file-select.constants';
import type { PictureTaker, TakenPictures } from './file-select.type';
import { groundPieces } from './ground-pieces';
import { runPictures } from './run-pictures';
import { sampleArt } from './sample-art';
import { pictureToUrl } from './picture-to-url';

const createFilePictures = (): PictureTaker => {
  let taken: TakenPictures = { pictures: NO_PICTURES, revision: 0 };
  let gearKey = '';
  let steady = 0;

  const urlOf = (kind: FileSelectPictureKind): string => {
    const picture = wasmGetFileSelectPicture(kind);
    return picture ? pictureToUrl(picture) : '';
  };

  const take = (): void => {
    const ground = wasmGetFileSelectPicture('ground');
    if (ground) registerGameArt(groundPieces(ground));
    const pictures = { files: FILE_KINDS.map(urlOf), fairyUp: urlOf('fairy-up'), fairyDown: urlOf('fairy-down'), runs: runPictures() };
    registerGameArt(sampleArt(pictures));
    taken = { pictures, revision: taken.revision + 1 };
  };

  return {
    read: ({ module, submodule, files }) => {
      if (module !== MODULE.files) return taken;
      // The native menu has loaded its graphics and palette by step 3.
      // Warm the pictures before selection opens, then refresh the settled art.
      if (submodule === 3 && taken.revision === 0) take();
      if (submodule !== READY_AT.files) return taken;
      const gear = files.map(({ isUsed, sword, shield, mail, gloves }) => [isUsed, sword, shield, mail, gloves]);
      const key = JSON.stringify([wasmFileSelectRuns(), gear]);
      steady = key === gearKey ? steady + 1 : 0;
      gearKey = key;
      if (steady === 0 || steady === PICTURE_SETTLES) take();
      return taken;
    },
  };
};

export { createFilePictures };
