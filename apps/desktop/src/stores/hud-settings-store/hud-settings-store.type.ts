/* @layer renderer-stores @kind types */
import type { MinimapSettings, WorldMapPin } from '@rotp/features';

/** What the GBA options change on the HUD and the item menu in the game's own look. */
interface OriginalHudLook {
  itemByHearts: boolean;
  noLifeWord: boolean;
  tightMenu: boolean;
  brackets: boolean;
  bottlesApart: boolean;
}

interface HudSettings {
  mode: 'original' | 'enhanced';
  style: 'vanilla' | 'modern';
  ratio: 'match' | '4:3' | '3:2' | '16:9' | '16:10' | 'custom';
  customW: number;
  customH: number;
  enhancedParts: ('main' | 'pause')[];
  heartMode: 'original' | 'smooth';
  magicMode: 'original' | 'accurate';
  countLayout: 'centered' | 'original';
  countdownStyle: 'pixel' | 'smooth';
  streamer: boolean;
  buttonSize: number;
  showMaxInYellow: boolean;
  pauseWords: boolean;
  originalLook: OriginalHudLook;
  minimap: MinimapSettings;
  hasOwnMaps: boolean;
  movesMapWater: boolean;
  hidesUnseenMap: boolean;
  mapPins: readonly WorldMapPin[];
}

interface HudSettingsStore extends HudSettings {
  setHudSettings: (patch: Partial<HudSettings>) => void;
}

export type { HudSettingsStore, OriginalHudLook };
