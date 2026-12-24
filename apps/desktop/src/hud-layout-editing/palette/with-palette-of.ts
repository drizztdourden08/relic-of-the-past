/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';

const withPaletteOf = (layout: HudLayout, palette: Record<string, string>): HudLayout =>
  (Object.keys(palette).length > 0 ? { ...layout, palette } : { ...layout, palette: undefined });

export { withPaletteOf };
