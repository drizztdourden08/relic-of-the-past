/* @layer renderer-hud @kind types */
import type { HudMenu, HudQuickMenu } from '@rotp/hud';

interface PlayableMenus {
  menu: HudMenu | null;
  quick: HudQuickMenu | null;
}

export type { PlayableMenus };
