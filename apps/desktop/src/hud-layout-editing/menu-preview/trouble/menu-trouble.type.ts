/* @layer renderer-components @kind types */
import type { HudContainer } from '@rotp/hud';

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

export type { MenuScreen, MenuTrouble, MenuTroubleCode };
