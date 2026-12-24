/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';

const withPartsOf = (layout: HudLayout, parts: NonNullable<HudLayout['parts']>): HudLayout =>
  ({ ...layout, parts: Object.keys(parts).length > 0 ? parts : undefined });

export { withPartsOf };
