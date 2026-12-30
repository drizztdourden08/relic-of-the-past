/* @layer renderer-hud @kind logic */
import type { FileSelectLook } from '@rotp/features';
import { DEFAULT_LAYOUT, layoutById, plainLayoutId } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { LAYOUT_OF_LOOK } from './files-layout.constants';

const matching = (layout: HudLayout): HudLayout => {
  if (layout.files) return layout;
  const named = [layout.id, layout.basedOn ?? ''].map((id) => layoutById(plainLayoutId(id))).find((like) => like?.files);
  return named ?? DEFAULT_LAYOUT;
};

const filesLayoutOf = (look: FileSelectLook, layout: HudLayout): HudLayout | null => {
  if (look === 'original' || look === 'original-ja') return null;
  if (look === 'match') return matching(layout);
  return layoutById(LAYOUT_OF_LOOK[look]) ?? null;
};

export { filesLayoutOf };
