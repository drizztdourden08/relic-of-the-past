/* @layer renderer-lib @kind types */
import type { HudMenuPress } from '@rotp/hud';
import type { InputBinding, SlotIndex } from '@rotp/game-data';
import type { ExtraVerbUse } from '@rotp/input-mapping';

interface MenuTap {
  assignment?: string;
  presses: readonly HudMenuPress[];
  slot: SlotIndex | null;
}

interface MenuControl extends MenuTap {
  binding: InputBinding;
}

type MenuTapListener = (tap: MenuTap) => void;

type MenuHeldListener = (presses: readonly HudMenuPress[]) => void;

interface HoldWatch {
  tap: (tap: MenuTap, nowMs: number, holds: boolean) => void;
  step: (isDown: boolean, nowMs: number) => void;
  drop: () => void;
}

interface StickTilt { x: number; y: number }

interface MenuReaderInput {
  onShort?: MenuTapListener;
  assignmentOf?: (tap: MenuTap) => string | null;
  onAssigning?: (slot: number) => void;
  onTap: MenuTapListener;
  onHeld?: MenuHeldListener;
  onTilt?: (tilt: StickTilt) => void;
  roleButtons?: boolean;
  navigatePad?: boolean;
  holdsForSecond?: (use: ExtraVerbUse) => boolean;
}

export type { HoldWatch, MenuControl, MenuHeldListener, MenuReaderInput, MenuTap, MenuTapListener, StickTilt };
