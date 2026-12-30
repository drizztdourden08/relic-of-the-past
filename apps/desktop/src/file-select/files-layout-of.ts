/* @layer renderer-hud @kind logic */
import type { FileSelectLook } from '@rotp/features';
import { DEFAULT_LAYOUT, layoutById } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { LAYOUT_OF_LOOK, LOOK_OF_LAYOUT } from './files-layout.constants';

const matching = (layout: HudLayout): HudLayout => {
  if (layout.files) return layout;
  const like = LOOK_OF_LAYOUT[layout.id] ?? layout.basedOn;
  const named = like === undefined ? undefined : layoutById(LOOK_OF_LAYOUT[like] ?? like);
  return named?.files ? named : DEFAULT_LAYOUT;
};

const filesLayoutOf = (look: FileSelectLook, layout: HudLayout): HudLayout | null => {
  if (look === 'original' || look === 'original-ja') return null;
  if (look === 'match') return matching(layout);
  return layoutById(LAYOUT_OF_LOOK[look]) ?? null;
};

export { filesLayoutOf };
