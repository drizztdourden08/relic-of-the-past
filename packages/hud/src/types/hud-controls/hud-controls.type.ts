/* @layer shared-hud @kind types */
import type { HudNode } from '../hud-node';
import type { Value } from '../hud-value';

type HudControllerKind =
  | 'snes' | 'xbox' | 'playstation' | 'switch-pro' | 'joycon' | 'gamecube' | 'switch-2' | 'generic' | 'keyboard' | 'touch';

type HudControlsGroup = 'face' | 'dpad' | 'more';

type HudControlsArrange = 'stack' | 'pad';

type HudControlsHide = 'none' | 'more' | 'all';

interface HudControlsSpec {
  type: 'controls';
  button: HudNode;
  faceGround?: HudNode;
  dpadGround?: HudNode;
  box?: Value;
  step?: Value;
  rowStep?: Value;
  dpadStep?: Value;
  roomWidth?: Value;
  roomHeight?: Value;
  gap?: Value;
  rowGap?: Value;
  perRow?: Value;
  arrange?: HudControlsArrange;
  align?: 'start' | 'center' | 'end';
  hide?: HudControlsHide;
  only?: string[];
  roomy?: boolean;
}

interface HudControlSpot { at: string; x: number; y: number; size?: number; way?: readonly number[] }

interface HudSpotPlace { x: number; y: number }

interface HudControllerMap {
  id: string;
  top?: { left: readonly string[]; right: readonly string[] };
  face: readonly HudControlSpot[];
  dpad: readonly HudControlSpot[];
  more: readonly string[];
  dpadAt?: HudSpotPlace;
  drop?: Readonly<Partial<Record<string, number>>>;
  roomy?: { face: readonly HudControlSpot[]; dpadAt?: HudSpotPlace };
  fill?: Readonly<Partial<Record<string, number>>>;
  keys?: readonly (readonly string[])[];
  pitch?: number;
}

interface HudControlSlot { slot: number; at: string | null }

interface HudControls { kind: HudControllerKind; slots: readonly HudControlSlot[] }

export type {
  HudControlSlot, HudControlSpot, HudControllerKind, HudControllerMap, HudControls, HudControlsArrange, HudControlsGroup,
  HudControlsHide, HudControlsSpec, HudSpotPlace,
};
