/* @layer renderer-app @kind logic */
import type { FileSelectLook } from '@rotp/features';
import type { StreamFiles } from '@rotp/stream-views';
import type { FilesView } from '@app/file-select';
import { registerGameArt } from '@app/hud/game-art';
import { useFileSelectStore } from '@app/stores/file-select-store';

const applyStreamFiles = (files: StreamFiles | null): void => {
  const store = useFileSelectStore.getState();
  if (!files?.view) {
    if (store.open) store.close();
    return;
  }
  registerGameArt(files.art);
  store.setLook(files.look as FileSelectLook);
  store.show(files.view as FilesView);
};

export { applyStreamFiles };
