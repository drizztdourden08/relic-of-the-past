/* @layer renderer-components @kind types */
import type { MenuTrouble } from '@app/hud-layout-editing/menu-preview';
import type { Jump } from '@app/hud-layout-editing/useJump';
import type { HudLayout } from '@rotp/hud';

interface StageTroubleProps {
  trouble: MenuTrouble;
  layout: HudLayout;
  onJump: Jump;
}

export type { StageTroubleProps };
