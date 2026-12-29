/* @layer shared-types @kind types */
import type { GearTiers } from '@rotp/game-core';
import type { HudMenuState, HudQuickState } from '@rotp/hud';
import type { StoreSnapshots } from './look-slice.type';

interface MenuCore {
  menuState: number;
  wantedItem: number;
  ownedMax: GearTiers;
  prizeShuffle: boolean;
  isTrueQuarter: boolean;
  playMinutes: number;
  mushroomHeld: boolean;
  acquired: readonly string[];
}

interface LostController {
  name: string;
  canSwitchProfile: boolean;
}

interface MenusSlice {
  stores: StoreSnapshots;
  core: MenuCore;
  menu: HudMenuState | null;
  quick: HudQuickState | null;
  menuFailed: boolean;
  functions: readonly object[];
  lostController: LostController | null;
}

export type { LostController, MenuCore, MenusSlice };
