/* @layer renderer-components @kind types */
import type { HudContainer, HudNode } from '@rotp/hud';

type MenuTroubleCode = 'no-page-slot' | 'hidden' | 'failed';

interface MenuTrouble {
  code: MenuTroubleCode;
  screen: string;
  element: string;
}

interface MenuScreen {
  key: string;
  level: number;
  root: HudContainer;
}

type Fails = (node: HudNode) => boolean;

export type { Fails, MenuScreen, MenuTrouble, MenuTroubleCode };
