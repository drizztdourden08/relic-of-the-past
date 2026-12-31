/* @layer bridge-wasm @kind types */
import type { EntityLight, EntityLights } from '../../entity-light-types';
import type { LightKind } from '../../shadow-casting-types';
import type { CoreCast, CoreLightFrame } from '../../shadow-casting';
import type { LightPart, LightParts } from '../light-parts';
import type { FoundSpot } from '../spot-finding';

interface Body {
  key: string;
  light: EntityLight;
  slot: number;
  carrier: number;
  ground: number;
  parts: readonly LightPart[];
}

interface NamedFigure {
  of: string;
  key: string;
  x: number;
  y: number;
  lastSeen: number;
}

type FigureNames = (bodies: readonly Body[], frame: LightParts, time: number) => Body[];

interface WholeBody {
  cast: CoreCast;
  at: number;
  own: readonly LightPart[];
}

interface Burning {
  light: EntityLight;
  spot: FoundSpot;
  way: readonly [x: number, y: number] | null;
  carrier: number;
  ground: number;
  share: number;
  want: number;
  lastSeen: number;
}

interface SourceFrame {
  core: CoreLightFrame;
  entities: EntityLights;
  kinds: ReadonlyMap<string, LightKind>;
  frame: LightParts;
  time: number;
  night: number;
}

interface ShineIn {
  entities: EntityLights;
  isDark: boolean;
}

interface FlashGuard {
  limit: (kind: LightKind | undefined, key: string, time: number, isCalm: boolean) => number;
  forget: (key: string) => void;
}

export type { Body, Burning, FigureNames, FlashGuard, NamedFigure, ShineIn, SourceFrame, WholeBody };
