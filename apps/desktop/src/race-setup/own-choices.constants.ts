/* @layer renderer-lib @kind constants */
import type { GameSettings } from '@rotp/features';

const OWN_CHOICES: readonly Partial<GameSettings>[] = [
  { aspectRatio: '16:9' },
  { offscreenAI: 'idle' },
  { hudMode: 'enhanced', hudEnhancedParts: ['main', 'pause'] },
  { hudStyle: 'modern' },
  { dialogBox: 'enhanced' },
  { linkSprite: 'own' },
];

export { OWN_CHOICES };
