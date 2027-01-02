/* @layer shared-types @kind types */
import type { TitleSword } from '@rotp/game-data';

interface HudMenuOrder {
  sorts: Partial<Record<string, string>>;
  orders: Partial<Record<string, readonly string[]>>;
  choices: Partial<Record<string, number>>;
}

type MinimapSign = 'doors' | 'caves' | 'stairs' | 'chests' | 'name';

interface MinimapSettings {
  minimap: 'hud' | 'on' | 'outside' | 'dungeons' | 'off';
  minimapShape: 'hud' | 'round' | 'square';
  minimapCorner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  minimapSize: number;
  minimapZoom: 'near' | 'middle' | 'far' | 'room';
  minimapStrength: number;
  minimapSigns: MinimapSign[];
  minimapTurns: boolean;
}

interface WorldMapPin { side: 'light' | 'dark'; x: number; y: number }

type NameKeyboardKind = 'modern' | 'classic';

type FileSelectLook = 'match' | 'enhanced' | 'majora' | 'modern' | 'relic' | 'original' | 'original-ja';

interface HudSettings extends MinimapSettings {
  hudMenuOrder: HudMenuOrder;
  hudMode: 'original' | 'enhanced';
  hudStyle: 'vanilla' | 'modern';
  hudStyleWaits: boolean;
  hudRatio: 'match' | '4:3' | '3:2' | '16:9' | '16:10' | 'custom';
  customHudAspectW: number;
  customHudAspectH: number;
  hudEnhancedParts: ('main' | 'pause')[];
  hudHeartMode: 'original' | 'smooth';
  hudMagicMode: 'original' | 'accurate';
  hudCountLayout: 'centered' | 'original';
  hudCountdownStyle: 'pixel' | 'smooth';
  hudStreamerMode: boolean;
  hudButtonSize: number;
  hudMaps: 'hud' | 'original';
  worldMapWater: boolean;
  worldMapClouds: boolean;
  worldMapPins: WorldMapPin[];
  birdMapByNumber: boolean;
  mapMemory: boolean;
  glowingFileFairy: boolean;
  fileSelectLook: FileSelectLook;
  nameKeyboard: NameKeyboardKind;
  titleScreen: 'original' | 'reimagined';
  originalTitle: 'us' | 'ja';
  titleMotion: 'still' | 'drifting';
  titleFollowsProgress: boolean;
  titleSword: TitleSword;
  langMenuScreens: boolean;
  langPauseWords: boolean;
  langMapLabels: boolean;
  langEndingCredits: boolean;
}

export type { FileSelectLook, HudSettings, MinimapSettings, MinimapSign, NameKeyboardKind, WorldMapPin };
