/* @layer shared-hud @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HUD_SCOPE_EXTRAS } from './variables-table.constants';

interface HudVariableDef {
  name: string;
  note: Message;
}

interface HudMenuNames { extraNames: readonly string[]; texts: readonly string[] }

type HudScopeExtra = (typeof HUD_SCOPE_EXTRAS)[number];

interface HudVitalsSource {
  healthCurrent: number;
  healthCapacity: number;
  magic: number;
  halfMagic: boolean;
  hasMagic?: boolean;
  armor: number;
  extraArmorPct?: number;
  arrows: number;
  maxArrows: number;
  bombs: number;
  maxBombs: number;
  keys: number;
  rupees: number;
  maxRupees: number;
  walletUpgrades?: boolean;
  holding?: boolean;
  hasSilverArrows: boolean;
}

interface HudCountdownSource {
  active: boolean;
  seconds: number;
  frames: number;
}

interface HudSlotSource {
  slot: number;
  amount: number | null;
  action: boolean;
  filled: boolean;
}

interface HudMapSource {
  shown: number;
  corner: number;
  shape: number;
  size: number;
  reach: number;
  strength: number;
  hasName: boolean;
}

interface HudOwnedSource {
  items: readonly number[];
  bottles: readonly number[];
  gear: { boots: number; flippers: number; gloves: number; moonPearl: number };
  pendants: number;
  crystals: number;
  fourSword: { isInside: boolean; parts: number };
}

export type {
  HudCountdownSource, HudMapSource, HudMenuNames, HudOwnedSource, HudScopeExtra, HudSlotSource, HudVariableDef, HudVitalsSource,
};
