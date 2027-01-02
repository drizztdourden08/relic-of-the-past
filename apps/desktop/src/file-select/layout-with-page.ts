/* @layer renderer-hud @kind logic */
import type { HudLayout } from '@rotp/hud';
import type { FilesPageId } from './file-select.type';
import { baseLayoutOf } from './base-layout-of';

const layoutWithPage = (layout: HudLayout, page: FilesPageId): HudLayout =>
  (layout.files?.pages.some(({ id }) => id === page) ? layout : baseLayoutOf(layout));

export { layoutWithPage };
