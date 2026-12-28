/* @layer renderer-app @kind hook */
import { applyNamesSlice } from '../apply-names-slice';
import { applySessionSlice } from '../apply-session-slice';
import { applySpriteSlice } from '../apply-sprite-slice';
import { applyTrackerSlice } from '../apply-tracker-slice';
import { MIRROR_SLICE } from '../widget-mirror.constants';
import { useAppliedSlice } from './useAppliedSlice';

const useWidgetMirror = (): void => {
  useAppliedSlice(MIRROR_SLICE.sprites, applySpriteSlice);
  useAppliedSlice(MIRROR_SLICE.names, applyNamesSlice);
  useAppliedSlice(MIRROR_SLICE.session, applySessionSlice);
  useAppliedSlice(MIRROR_SLICE.tracker, applyTrackerSlice);
};

export { useWidgetMirror };
