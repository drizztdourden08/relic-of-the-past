/* @layer shared-types @kind types */

type EntityCast = 'sprite' | 'ancilla' | 'garnish';

type SpriteField =
  | 'behavior' | 'spriteState' | 'graphics' | 'health' | 'facing' | 'looking' | 'timer' | 'timer1' | 'timer2' | 'timer3' | 'timer4'
  | 'speedX' | 'speedY' | 'colorRow' | 'subtype' | 'step' | 'a' | 'b' | 'c' | 'e' | 'g';

type AncillaField = 'phase' | 'timer' | 'facing' | 'speedX' | 'speedY' | 'step';

type GarnishField = 'countdown';

type EntityField = SpriteField | AncillaField | GarnishField;

interface EntityState {
  field: EntityField;
  from: number;
  to: number;
}

type TileRange = readonly [first: number, last: number];

interface EntitySpot {
  rows: readonly number[];
  colors: readonly number[];
  tiles: readonly TileRange[];
  ahead: number;
  up: number;
  isSplit: boolean;
}

type GlowEffect = 'soft' | 'gem' | 'fire' | 'frost' | 'spark';

interface EntityGlow {
  effect: GlowEffect;
  color: string;
  strength: number;
  spread: number;
}

interface EntityCurve {
  field: EntityField;
  every: number;
  shares: readonly number[];
}

type InTheDark = 'shown' | 'noticed' | 'faint' | 'always';

type LightWay = 'none' | 'looking' | 'motion';

interface EntityOwn {
  color: string | null;
  reach: number | null;
}

interface EntityLight {
  id: string;
  target: string;
  cast: EntityCast;
  types: readonly number[];
  states: readonly EntityState[];
  isCarried?: boolean;
  isSteady?: boolean;
  isPerFigure?: boolean;
  noticed?: readonly EntityState[];
  spot: EntitySpot;
  kind: string | null;
  own: EntityOwn;
  share: number;
  isItself: boolean;
  way: LightWay;
  inTheDark: InTheDark;
  curve: EntityCurve | null;
  glow: EntityGlow | null;
}

interface EntityLights {
  strength: number;
  glowStrength: number;
  list: EntityLight[];
}

export type {
  AncillaField, EntityCast, EntityField, EntityLight, EntityLights, EntitySpot, GarnishField, GlowEffect, SpriteField,
};
