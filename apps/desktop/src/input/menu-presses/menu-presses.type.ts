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

type MenuHeldListener = (presses: readonly HudMenuPress[]) => void;

interface StickTilt { x: number; y: number }

interface MenuReaderInput {
  onTap: MenuTapListener;
  onHeld?: MenuHeldListener;
  onTilt?: (tilt: StickTilt) => void;
  roleButtons?: boolean;
}

export type { MenuControl, MenuHeldListener, MenuReaderInput, MenuTap, MenuTapListener, StickTilt };
