/* @layer bridge-wasm @kind logic */
import { NOTHING_TOLD } from '@app/stores/told-store';
import type { ToldFacts } from '@app/stores/told-store';
import { TOLD_KEY } from './told.constants';
import type { KeptTold } from './told.type';

const keyOf = (profileId: string): string => `${TOLD_KEY}.${profileId}`;

const toldMemory = {
  read: (profileId: string, seed: string): ToldFacts => {
    try {
      const kept = JSON.parse(localStorage.getItem(keyOf(profileId)) ?? 'null') as KeptTold | null;
      return kept?.seed === seed ? { ...NOTHING_TOLD, ...kept.facts } : NOTHING_TOLD;
    } catch {
      return NOTHING_TOLD;
    }
  },
  keep: (profileId: string, seed: string, facts: ToldFacts): void => {
    const kept: KeptTold = { seed, facts };
    localStorage.setItem(keyOf(profileId), JSON.stringify(kept));
  },
};

export { toldMemory };
