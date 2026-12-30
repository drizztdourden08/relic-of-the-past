/* @layer renderer-lib @kind constants */
import type { GameSettings } from '@rotp/features';
import { DEFAULT_SETTINGS } from '@rotp/game-core';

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
];

export { OWN_CHOICES };
