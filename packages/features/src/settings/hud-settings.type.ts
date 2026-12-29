/* @layer shared-types @kind types */
import type { TitleSword } from '@rotp/game-data';

interface HudMenuOrder {
  sorts: Partial<Record<string, string>>;
  orders: Partial<Record<string, readonly string[]>>;
  choices: Partial<Record<string, number>>;
}

interface HudSettings {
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

export type { HudSettings };
