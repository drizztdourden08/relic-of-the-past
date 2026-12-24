/* @layer renderer-lib @kind logic */
import { DEFAULT_LAYOUT, layoutById } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';

const fallbackLayout = (layout: HudLayout | null | undefined): HudLayout =>
  (layout?.basedOn ? layoutById(layout.basedOn) : undefined) ?? DEFAULT_LAYOUT;

export { fallbackLayout };
