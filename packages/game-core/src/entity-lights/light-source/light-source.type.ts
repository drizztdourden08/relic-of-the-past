/* @layer bridge-wasm @kind types */
import type { EntityLight, EntityLightProject, GlowEffect } from '../../entity-light-types';
import type { CoreLightFrame } from '../../shadow-casting';
import type { LightPart, LightParts } from '../light-parts';
import type { FoundSpot } from '../spot-finding';

interface MovingLight {
  id: string;
  kind: string;
  x: number;
  y: number;
  lift: number;
  way: readonly [x: number, y: number] | null;
  share: number;
  carrier: number;
}

interface SpriteGlow {
  id: string;
  carrier: number;
  x: number;
  y: number;
  radius: number;
  color: string;
  strength: number;
  effect: GlowEffect;
}

interface SourceLights {
  lights: MovingLight[];
  glows: SpriteGlow[];
}

interface Body {
  key: string;
  light: EntityLight;
  slot: number;
  carrier: number;
  ground: number;
  parts: readonly LightPart[];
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
  project: EntityLightProject;
  frame: LightParts;
  time: number;
}

interface EntitySource {
  read: (core: CoreLightFrame, project: EntityLightProject, time: number) => SourceLights;
  rest: () => void;
}

export type { Body, Burning, EntitySource, MovingLight, SourceFrame, SourceLights, SpriteGlow };
