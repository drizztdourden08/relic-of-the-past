/* @layer renderer-app @kind hook */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { gbaValueOf } from '@rotp/features';
import type { GameSettings, GbaEntry, GbaValue } from '@rotp/features';
import { seedHoldsPalace } from '@app/game/seed-palace';

const useShownGbaValue = (settings: GameSettings, entry: GbaEntry): GbaValue => {
  const isPalaceOfSeed = useProfilesStore((state) => seedHoldsPalace(state.active?.randomizer));
  return entry.id === 'extraDungeon' && isPalaceOfSeed ? true : gbaValueOf(settings, entry);
};

export { useShownGbaValue };
