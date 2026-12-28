/* @layer renderer-app @kind logic */
import { LOCK_CAUSE_ORDER } from '@drizztdourden08/brock-react';
import type { LockCauseProvider } from '@drizztdourden08/brock-react';
import type { GameSettings } from '@rotp/features';
import { useJapaneseGraphicsStore } from '@app/stores/japanese-graphics-store';
import { JAPANESE_GRAPHICS_KEYS, JAPANESE_PIECE_OF_KEY } from './japanese-graphics-keys.constants';

const missingFromPack = (key: string): boolean => {
  const status = useJapaneseGraphicsStore.getState();
  if (JAPANESE_GRAPHICS_KEYS.includes(key)) return !status.available;
  const piece = JAPANESE_PIECE_OF_KEY[key];
  return piece !== undefined && !status[piece];
};

const japaneseGraphicsLockProvider: LockCauseProvider<GameSettings> = {
  id: 'japaneseGraphics',
  order: LOCK_CAUSE_ORDER.developer,
  causeOf: (key) => (missingFromPack(key) ? 'japaneseGraphics' : null),
};

export { japaneseGraphicsLockProvider };
