/* @layer renderer-hud @kind logic */
import type { FileSelectLook } from '@rotp/features';
import { layoutById } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { baseLayoutOf } from './base-layout-of';
import { LAYOUT_OF_LOOK } from './files-layout.constants';

const matching = (layout: HudLayout): HudLayout => (layout.files ? layout : baseLayoutOf(layout));

const filesLayoutOf = (look: FileSelectLook, layout: HudLayout): HudLayout | null => {
  if (look === 'original' || look === 'original-ja') return null;
  if (look === 'match') return matching(layout);
  return layoutById(LAYOUT_OF_LOOK[look]) ?? null;
};

export { filesLayoutOf };
