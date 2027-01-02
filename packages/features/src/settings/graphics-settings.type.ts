/* @layer shared-types @kind types */
import type { PictureParts } from '../picture-parts/picture-parts.type';

interface GraphicsSettings {
  newRenderer: boolean;
  enhancedMode7: boolean;
  noSpriteLimits: boolean;
  linearFiltering: boolean;
  dimFlashes: boolean;
  linkSprite: string | null;
  spriteReplacement: boolean;
  windowMode: 'windowed' | 'borderless' | 'fullscreen';
  displayMonitor: string;
  syncedRateInFullscreen: boolean;
  syncedRateTargetHz: number;
  viewportConstraint: 'none' | 'fit' | 'fill';
  pixelPerfect: boolean;
  pictureAlign: 'center' | 'top' | 'bottom' | 'left' | 'right';
  renderIntoNotch: boolean;
  overworldEdgeEffect: boolean;
  enemyBurn: boolean;
  postProcessingShadows: boolean;
  hdWeather: boolean;
  rainShowers: 'off' | 'rare' | 'normal' | 'often';
  showerGapMinutes: number;
  flameStyle: 'pixel' | 'modern';
  lightTime: 'moves' | 'story' | 'fixed';
  lightHour: number;
  lightDayMinutes: number;
  seasons: 'off' | 'changing' | 'summer' | 'autumn' | 'winter' | 'spring';
  seasonDays: number;
  hdGround: boolean;
  hdWater: boolean;
  pictureParts: Partial<PictureParts>;
  pictureSwipeSeconds: number;
  hideSpaceBeyondWalls: boolean;
  clearOldRoomEnemies: boolean;
  coloredRupees: boolean;
  itemSheen: boolean;
}

export type { GraphicsSettings };
