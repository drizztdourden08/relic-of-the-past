/* @layer renderer-lib @kind constants */
import { GBA_DEFAULTS, GBA_ENTRIES, gbaPresetPatch } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { DEFAULT_SETTINGS } from '@rotp/game-core';

const LOOKS = GBA_ENTRIES.filter(({ home }) => 'in' in home && home.in !== 'gbaRules');

const OWN_CHOICES: readonly Partial<GameSettings>[] = [
  { haptics: { ...DEFAULT_SETTINGS.haptics, enabled: false } },
  { haptics: { ...DEFAULT_SETTINGS.haptics, enabled: true } },
  { dialogBox: 'original' },
  { titleScreen: 'original', originalTitle: 'ja' },
  { titleScreen: 'original', originalTitle: 'us' },
  { titleScreen: 'reimagined' },
  { enableMSU: 'true' },
  { enableMSU: 'deluxe' },
  { enableMSU: 'false' },
  { offscreenAI: 'paused' },
  { offscreenAI: 'vanilla' },
  { aspectRatio: '16:9' },
  { offscreenAI: 'idle' },
  { hudMode: 'enhanced', hudEnhancedParts: ['main', 'pause'] },
  { hudStyle: 'modern' },
  { dialogBox: 'enhanced' },
  { linkSprite: 'own' },
  { gbaLook: GBA_DEFAULTS.gbaLook, gbaSounds: GBA_DEFAULTS.gbaSounds },
  gbaPresetPatch(DEFAULT_SETTINGS, LOOKS, 'everything'),
];

export { OWN_CHOICES };
