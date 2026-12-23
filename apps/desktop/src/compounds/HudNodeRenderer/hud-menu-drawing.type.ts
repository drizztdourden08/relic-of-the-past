/* @layer renderer-hud @kind types */
import type { HudHeroPose, HudMenuPress, HudMenuVeil, PlacedNode } from '@rotp/hud';
import type { Facing, PlayerSheet, PoseState } from '@rotp/game-data';
import type { GlyphSource } from '@rotp/input-mapping';
import type { ResolvedRow } from '@rotp/packs';

interface HudMenuValues {
  numbers: Readonly<Record<string, number>>;
  texts: Readonly<Record<string, string>>;
}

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
}

interface HudMenuDrawing {
  values?: HudMenuValues;
  valuesOf?: (id: string) => HudMenuValues | undefined;
  focus?: string | null;
  language?: string;
  label?: (key: string) => string;
  pages?: Readonly<Record<number, readonly PlacedNode[]>>;
  pressGlyph?: (press: HudMenuPress, pack?: string) => GlyphSource | null;
  hero?: HudMenuHero | null;
  snapshot?: string | null;
  veil?: HudMenuVeil;
  onHover?: (id: string) => void;
  onPress?: (id: string) => void;
}

export type { HudHeroFrame, HudHeroSpot, HudMenuDrawing, HudMenuHero, HudMenuValues };
