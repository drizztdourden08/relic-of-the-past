/* @layer renderer-lib @kind types */
import type { HudMenuPress } from '@rotp/hud';
import type { InputBinding, SlotIndex } from '@rotp/game-data';

interface MenuTap {
  presses: readonly HudMenuPress[];
  slot: SlotIndex | null;
}

interface MenuControl extends MenuTap {
  binding: InputBinding;
}

type MenuTapListener = (tap: MenuTap) => void;

export type { MenuControl, MenuTap, MenuTapListener };
