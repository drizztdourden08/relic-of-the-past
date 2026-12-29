/* @layer renderer-app @kind logic */
import { INACTIVE_FRAME } from '@rotp/game-core';
import type { StreamSlices } from '@rotp/stream-views';
import { useDialogStore } from '@app/stores/dialog-store';

const applyDialogSlice = ({ frame }: StreamSlices['dialog']): void => {
  useDialogStore.getState()._setFrame(frame ?? INACTIVE_FRAME);
};

export { applyDialogSlice };
