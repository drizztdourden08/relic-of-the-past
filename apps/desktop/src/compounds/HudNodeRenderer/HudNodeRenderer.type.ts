/* @layer renderer-hud @kind types */
import type { HeartMode } from '../../primitives/HudHeart';
import type { HudCountdownVariant } from '../HudCountdown';
import type { HudMapContent } from '../HudMap';
import type { PlacedNode, HudControls, HudElementSpec, HudWordsReader } from '@rotp/hud';
import type { SlotIndex } from '@rotp/game-data';
import type { DpadGlyph, GlyphSource } from '@rotp/input-mapping';
import type { PadLook, PadPart } from '@app/input/pad-art';
import type { HudMenuDrawing } from './behavior/hud-menu-drawing.type';

type HudGlyphSpec = Omit<Extract<HudElementSpec, { type: 'glyph' }>, 'slot'> & { slot?: SlotIndex };

type HudSlotRole = 'item' | 'sword' | 'action' | 'cancel' | 'map' | 'none';

interface HudVitalsContent {
  healthCurrent: number;
  healthCapacity: number;
  heartMode: HeartMode;
  armor: number;
  extraArmorPct?: number;
  magic: number;
  halfMagic: boolean;
  hasMagic?: boolean;
  bombs: number;
  maxBombs: number;
  arrows: number;
  maxArrows: number;
  keys: number;
  hasSilverArrows: boolean;
  rupees: number;
  maxRupees: number;
  walletUpgrades?: boolean;
  holding?: boolean;
  showMaxInYellow: boolean;
}

interface HudSlotContent {
  itemSprite: string | null;
  role: HudSlotRole;
  dimmed: boolean;
}

interface HudCountdownContent {
  variant: HudCountdownVariant;
  total: number;
  remaining: number;
  fractionLeft: number;
}

interface HudControllerContent {
  look: PadLook | 'keyboard';
  parts: readonly PadPart[];
  positions: Readonly<Record<SlotIndex, string | null>>;
  keys: readonly string[];
}

interface HudNodeContent {
  vitals: HudVitalsContent;
  slots: Readonly<Record<SlotIndex, HudSlotContent>>;
  glyph: (spec: HudGlyphSpec) => GlyphSource | null;
  dpad?: DpadGlyph | null;
  controls?: HudControls;
  countdown?: HudCountdownContent;
  controller?: HudControllerContent;
  map?: HudMapContent;
  hourNow?: () => number | null;
}

interface HudNodeRendererProps {
  nodes: readonly PlacedNode[];
  scale: number;
  content: HudNodeContent;
  spritesBase: string;
  origin?: { x: number; y: number };
  onSlotPress?: (slot: SlotIndex) => void;
  dataScope?: Readonly<Record<string, number>>;
  clockOverrideMs?: number | null;
  words?: HudWordsReader;
  menu?: HudMenuDrawing;
}

interface DrawOrigin { x: number; y: number }

export type {
  DrawOrigin, HudControllerContent, HudCountdownContent, HudGlyphSpec, HudNodeContent, HudNodeRendererProps, HudSlotContent,
  HudVitalsContent,
};
