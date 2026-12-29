/* @layer renderer-stores @kind types */
import type { FunctionMapping } from '@rotp/features';
import type { GearTiers, ViewportInfo } from '@rotp/game-core';
import type { ButtonMapping, DeviceFamily,PlayerSheet, TitleFrame, TitleProgress } from '@rotp/game-data';
import type { HudControllerKind, HudMenuState, HudQuickState } from '@rotp/hud';
import type { GlyphPack } from '@rotp/input-mapping';

interface FedTitle {
  frame: TitleFrame;
  hidden: boolean;
  poly: Uint8Array | null;
  palette: number[] | null;
}

interface FedCore {
  extraArmorPct: number;
  menuState: number;
  wantedItem: number;
  ownedMax: GearTiers;
  prizeShuffle: boolean;
  isTrueQuarter: boolean;
  playMinutes: number;
  mushroomHeld: boolean;
  acquired: readonly string[];
  viewport: ViewportInfo | null;
  title: FedTitle | null;
  progress: TitleProgress;
  menu: HudMenuState | null;
  quick: HudQuickState | null;
  family: DeviceFamily | null;
  controllerKind: HudControllerKind | null;
  buttons: ButtonMapping[];
  functions: FunctionMapping[];
  hero: PlayerSheet | null;
  pauseNames: object | null;
  glyphPacks: readonly GlyphPack[];
  lettersKey: string;
  captureFrame: () => Promise<Blob | null>;
}

interface FedCoreStore {
  fed: FedCore | null;
  take: (patch: Partial<FedCore>) => void;
}

export type { FedCore, FedCoreStore, FedTitle };
