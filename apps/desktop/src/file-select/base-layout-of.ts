/* @layer renderer-hud @kind logic */
import { DEFAULT_LAYOUT, layoutById, plainLayoutId } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';

const baseLayoutOf = (layout: HudLayout): HudLayout =>
  [layout.id, layout.basedOn ?? ''].map((id) => layoutById(plainLayoutId(id))).find((like) => like?.files) ?? DEFAULT_LAYOUT;

export { baseLayoutOf };
