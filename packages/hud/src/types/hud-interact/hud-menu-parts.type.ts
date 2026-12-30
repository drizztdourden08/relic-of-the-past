/* @layer shared-types @kind types */
import type { Paint, Value } from '../hud-value';

interface HudPageOutletSpec { type: 'page'; level?: number }

type HudHeroPiece = 'sword' | 'shield' | 'mail' | 'gloves' | 'bow';

interface HudLinkSpec {
  type: 'link';
  from: string;
  to: string;
  color: Paint;
  width: Value;
  bend?: 'straight' | 'elbow';
  dot?: Value;
  slot?: Value;
  hero?: string;
  piece?: HudHeroPiece;
  faint?: Value;
}

interface HudControllerSpec {
  type: 'controller';
  color: Paint;
  lit?: Paint;
  width?: Value;
}

interface HudBarSpec {
  type: 'bar';
  value: Value;
  max: Value;
  fill: Paint;
  track?: Paint;
  toward?: 'right' | 'left' | 'up' | 'down';
  segments?: Value;
  gap?: Value;
}

type HudHeroPose = 'stand' | 'swing' | 'use' | 'walk' | 'guard' | 'charge' | 'bow';

interface HudHeroPoseRule { when?: string; pose: HudHeroPose; time?: Value; step?: Value }

interface HudHeroSpec {
  type: 'hero';
  place: 'here' | 'in-game';
  zoom: Value;
  facing?: 'down' | 'up' | 'left' | 'right';
  turn?: Value;
  poses?: HudHeroPoseRule[];
}

interface HudSnapshotSpec { type: 'snapshot'; dim?: Value }

export type {
  HudBarSpec, HudControllerSpec, HudHeroPiece, HudHeroPose, HudHeroPoseRule, HudHeroSpec, HudLinkSpec, HudPageOutletSpec, HudSnapshotSpec,
};
