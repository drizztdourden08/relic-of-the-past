/* @layer renderer-hud @kind types */
import type { RefObject } from 'react';
import type { GameUIState } from '@rotp/game-data';
import type { HudNotices, HudWordsReader } from '@rotp/hud';

interface HudData {
  healthCurrent: number;
  healthCapacity: number;
  magicPower: number;
  halfMagic: boolean;
  rupees: number;
  bombs: number;
  arrows: number;
  keys: number;
  equippedY: number;
  items: number[];
  bottles: number[];
  separateBottles: boolean;
  maxRupees: number;
  walletUpgrades: boolean;
  holding: boolean;
  maxBombs: number;
  maxArrows: number;
}

interface HudConfig {
  scale: number;
  spritesBase: string;
}

interface UseHudResult {
  data: HudData;
  config: HudConfig;
  spriteUrl: (filename: string) => string;
}

interface PauseMenuData {
  items: number[];
  equippedY: number;
  equippedX: number;
  pendants: number;
  crystals: number;
  sword: number;
  shield: number;
  armor: number;
  gloves: number;
  boots: number;
  flippers: number;
  moonPearl: number;
  abilityFlags: number;
  showCrystals: boolean;
  progressIndicator: number;
  heartPieces: number;
  isInDungeon: boolean;
  bigKeys: number;
  maps: number;
  compasses: number;
  palaceIndex: number;
  bottles: number[];
  separateBottles: boolean;
  shared: number;
  fourSword: GameUIState['fourSword'];
}

interface PauseMenuConfig {
  scale: number;
  spritesBase: string;
}

interface UsePauseMenuResult {
  data: PauseMenuData;
  config: PauseMenuConfig;
  spriteUrl: (filename: string) => string;
}

interface HudDrawChoice {
  mode: 'original' | 'enhanced';
  style: 'vanilla' | 'modern';
  enhancedParts: readonly ('main' | 'pause')[];
}

interface LayoutNoticeSkin {
  design: HudNotices;
  streamer: boolean;
  scale: number;
  spritesBase: string;
  words: HudWordsReader;
}

interface RoomSize {
  roomRef: RefObject<HTMLElement | null>;
  width: number;
  height: number;
}

export type {
  HudConfig, HudData, HudDrawChoice, LayoutNoticeSkin, PauseMenuConfig, PauseMenuData, RoomSize, UseHudResult, UsePauseMenuResult,
};
