/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { MenuTrouble } from '@app/hud-layout-editing/menu-preview';
import type { Jump } from '@app/hud-layout-editing/jump.type';
import type { HudLayout } from '@rotp/hud';

interface StageTroubleProps {
  trouble: MenuTrouble;
  layout: HudLayout;
  onJump: Jump;
  children?: ReactNode;
}

interface TroubleNames { name: string; slot: string }

export type { StageTroubleProps, TroubleNames };
