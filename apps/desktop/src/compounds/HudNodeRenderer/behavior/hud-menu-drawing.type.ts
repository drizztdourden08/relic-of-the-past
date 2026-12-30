/* @layer renderer-hud @kind types */
import type { HudHeroPose, HudMenuPress, HudMenuVeil } from '@rotp/hud';
import type { Facing, PlayerSheet, PoseState } from '@rotp/game-data';
import type { GlyphSource } from '@rotp/input-mapping';
import type { ResolvedRow } from '@rotp/packs';
import type { HeroPoseKind } from '@rotp/game-core';
import type { HeroPicture } from '@app/game/hero-picture';

interface HudHeroFrame {
  state: PoseState;
  frame: number;
  facing?: Facing;
  offsetX?: number;
  offsetY?: number;
}

interface HudHeroSpot { x: number; y: number; unit: number }

interface HudMenuHero {
  sheet: PlayerSheet;
  row: ResolvedRow;
  poses: Partial<Record<HudHeroPose, HudHeroFrame>>;
  inGame?: HudHeroSpot | null;
  equipped?: (kind: HeroPoseKind, step: number) => HeroPicture | null;
}

interface HudMenuDrawing {
  focus?: string | null;
  pressGlyph?: (press: HudMenuPress, pack?: string) => GlyphSource | null;
  hero?: HudMenuHero | null;
  snapshot?: string | null;
  veil?: HudMenuVeil;
  onHover?: (id: string) => void;
}

export type { HudHeroFrame, HudHeroSpot, HudMenuDrawing, HudMenuHero };
