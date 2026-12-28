/* @layer renderer-app @kind logic */
import type { FeedMessage } from '@rotp/stream-views';
import { applyStores } from '@app/stream-stores';
import { applyDialogSlice } from './apply-dialog-slice';
import { applyHudSlice } from './apply-hud-slice';
import { applyLookSlice } from './apply-look-slice';
import { applyMenusSlice } from './apply-menus-slice';
import { applyViewportSlice } from './apply-viewport-slice';

const applySlice = (message: FeedMessage): void => {
  if (message.kind === 'viewport') applyViewportSlice(message.slice);
  if (message.kind === 'hud') applyHudSlice(message.slice);
  if (message.kind === 'dialog') applyDialogSlice(message.slice);
  if (message.kind === 'look') applyLookSlice(message.slice);
  if (message.kind === 'menus') applyMenusSlice(message.slice);
  if (message.kind === 'navigation') applyStores('navigation', message.slice.stores);
};

export { applySlice };
