/* @layer renderer-lib @kind logic */
import type { StreamFiles } from '@rotp/stream-views';
import { shownFiles } from '@app/file-select';
import { gameArtNow } from '@app/hud/game-art';
import { useFileSelectStore } from '@app/stores/file-select-store';

const streamFiles = (): StreamFiles | null => {
  const { look, open, view, keyboard } = useFileSelectStore.getState();
  return open && view ? { look, open, view: shownFiles(view, keyboard), art: gameArtNow() } : null;
};

export { streamFiles };
