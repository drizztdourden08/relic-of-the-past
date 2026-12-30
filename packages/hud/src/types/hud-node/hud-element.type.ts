/* @layer shared-types @kind types */
import type { SdlAxisName, SdlButtonName } from '@rotp/game-data';
import type { HudButtonSpec } from '../hud-button';
import type { HudClockSpec } from '../hud-clock';
import type { HudControlsSpec } from '../hud-controls';
import type { HudCountdownSpec } from '../hud-countdown';
import type {
  HudBarSpec, HudControllerSpec, HudHeroSpec, HudLinkSpec, HudList, HudMenuPress, HudPageOutletSpec, HudSnapshotSpec,
} from '../hud-interact';
import type { HudMapSignSpec, HudMapSpec } from '../hud-map';
import type { HudPartSpec } from '../hud-part';
import type { HudRupeeSpec } from '../hud-rupee';
import type { HudShapeSpec } from '../hud-shape';
import type { HudTextSpec } from '../hud-text';
import type { Value } from '../hud-value';
import type { HudBox } from './hud-box.type';
import type { HudNode } from './hud-node.type';

type HudGlyphPosition = SdlButtonName | SdlAxisName | 'DPAD';

interface HudRepeatSpec { type: 'repeat'; count?: Value; list?: HudList; item?: string; child: HudNode }

interface HudDataPicture { from: 'data'; name: string }

interface HudSwitchCase { when: string; node: HudNode }

interface HudSwitchSpec { type: 'switch'; cases: HudSwitchCase[]; otherwise?: HudNode }

interface HudGlyphElementSpec {
  type: 'glyph';
  position?: HudGlyphPosition;
  slot?: Value;
  press?: HudMenuPress;
  tap?: HudMenuPress;
  pack?: string;
  live?: boolean;
}

type HudElementSpec =
  | HudGlyphElementSpec
  | { type: 'slot'; index: Value }
  | { type: 'sprite'; file: string | HudDataPicture; box?: { w: number; h: number }; outline?: boolean }
  | { type: 'spacer' }
  | HudTextSpec
  | HudButtonSpec
  | HudShapeSpec
  | HudCountdownSpec
  | HudClockSpec
  | HudRepeatSpec
  | HudSwitchSpec
  | HudPageOutletSpec
  | HudLinkSpec
  | HudBarSpec
  | HudHeroSpec
  | HudSnapshotSpec
  | HudControllerSpec
  | HudControlsSpec
  | HudRupeeSpec
  | HudMapSpec
  | HudMapSignSpec
  | HudPartSpec;

interface HudElement extends HudBox {
  kind: 'element';
  element: HudElementSpec;
  fit?: 'contain';
}

export type {
  HudDataPicture, HudElement, HudElementSpec, HudGlyphPosition, HudRepeatSpec, HudSwitchCase, HudSwitchSpec,
};
