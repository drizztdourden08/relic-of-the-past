/* @layer bridge-wasm @kind types */
import type { BladeNow } from '../../sword-glow';
import type { GlowEffect } from '../../entity-light-types';
import type { Sway } from '../flame-sway';
import type { ShadowQuality } from './renderer.type';

interface FrameLight {
  id: string;
  x: number;
  y: number;
  height: number;
  reach: number;
  color: readonly [red: number, green: number, blue: number];
  way: readonly [x: number, y: number];
  lean: number;
  castsShadows: boolean;
  carrier: number;
  isItself: boolean;
  isPlain: boolean;
  isCovered?: boolean;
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

interface FrameBlade {
  now: BladeNow;
  world: readonly [x: number, y: number];
  isCalm: boolean;
}

interface FrameWeather {
  area: number;
  isRaining: boolean;
  isMisty: boolean;
  isUndimmed: boolean;
}

interface FrameClock {
  hour: number;
  night: number;
}

interface FrameFlash {
  color: string;
  strength: number;
  direction: number;
  elevation: number;
}

interface PlainPicture {
  data: Uint8Array;
  width: number;
  height: number;
}

interface PlacedLight extends FrameLight {
  isFixed: boolean;
  isWindow: boolean;
}

interface ReachedLight {
  light: PlacedLight;
  weight: number;
}

interface ShadowPicks {
  lights: Set<string>;
  pairs: Map<string, number>;
  lastTime: number;
}

interface LiveWish {
  quality: ShadowQuality;
  picks: ShadowPicks;
  step: number;
  hour: number;
  sways: readonly Sway[];
}

interface GapInputs {
  floats: Record<string, number>;
  vectors: Record<string, readonly number[]>;
}

interface PixelPart {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type {
  GapInputs, PixelPart,
  FrameBlade, FrameClock, FrameFlash, FrameLight, FrameWeather, LiveWish, PlacedLight, PlainPicture, ReachedLight, ShadowPicks, SpriteGlow,
};
