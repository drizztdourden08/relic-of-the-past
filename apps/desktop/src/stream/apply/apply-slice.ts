/* @layer renderer-app @kind logic */
import type { FeedMessage } from '@rotp/stream-views';
import { applyDialogSlice } from './apply-dialog-slice';
import { applyHudSlice } from './apply-hud-slice';

const applySlice = (message: FeedMessage): void => {
  if (message.kind === 'hud') applyHudSlice(message.slice);
  if (message.kind === 'dialog') applyDialogSlice(message.slice);
};

export { applySlice };
