/* @layer renderer-app @kind logic */
import type { ViewportSlice } from '@rotp/stream-views';
import { GAME_VIEW_RESIZED_EVENT } from '@app/hooks/live-aspect.constants';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { applyStreamFiles } from './apply-stream-files';

const applyViewportSlice = ({ info, title, files }: ViewportSlice): void => {
  const { fed, take } = useFedCoreStore.getState();
  const linesBefore = fed?.viewport?.extraTopBottom;
  take({ viewport: info, title: title && { ...title, poly: title.poly && Uint8Array.from(title.poly) } });
  applyStreamFiles(files);
  if (linesBefore !== info?.extraTopBottom) window.dispatchEvent(new Event(GAME_VIEW_RESIZED_EVENT));
};

export { applyViewportSlice };
