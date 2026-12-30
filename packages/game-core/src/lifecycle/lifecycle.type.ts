/* @layer bridge-wasm @kind types */
import type { ScreenTable } from '@rotp/asset-extraction';
import type { JapaneseLayoutBanks } from '../types';

interface AutoSaveConfig {
  enabled: boolean;
  intervalSeconds: number;
  maxEntries: number;
  saveOnQuit: boolean;
}

type LifecycleState = {
  pendingLinkSprite: Uint8Array | null;
  pendingLanguageScreens: readonly ScreenTable[];
  pendingJapaneseGraphics: readonly ScreenTable[];
  pendingJapaneseLayout: JapaneseLayoutBanks;
  activeAutoSaveConfig: AutoSaveConfig | null;
  appPauseUnsub: (() => void) | null;
};

export type { AutoSaveConfig, LifecycleState };
