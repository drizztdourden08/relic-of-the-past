/* @layer renderer-hud @kind types */
import type { DpadArm, DpadGlyph } from '@rotp/input-mapping';

interface HudDpadProps {
  glyph: DpadGlyph;
  held: ReadonlySet<DpadArm>;
  scale: number;
  size: number;
}

export type { HudDpadProps };
