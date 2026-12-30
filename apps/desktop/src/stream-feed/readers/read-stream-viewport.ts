/* @layer renderer-lib @kind logic */
import { wasmGetViewportInfo } from '@rotp/game-core';
import type { StreamSlices, StreamTitle } from '@rotp/stream-views';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useTitleSettingsStore } from '@app/stores/title-settings-store';
import { streamFiles } from './stream-files';
import { titleNow } from '@app/views/TitleView/behavior/title-now';

const streamTitle = (): StreamTitle | null => {
  if (useGameUIStore.getState().mode !== 'title' || useTitleSettingsStore.getState().screen !== 'reimagined') return null;
  const title = titleNow();
  return title && { ...title, poly: title.poly && [...title.poly] };
};

const readStreamViewport = (): StreamSlices['viewport'] => ({ info: wasmGetViewportInfo(), title: streamTitle(), files: streamFiles() });

export { readStreamViewport };
