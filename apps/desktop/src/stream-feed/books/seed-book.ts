/* @layer renderer-lib @kind logic */
import type { SeedCardFacts } from '@rotp/run-record';
import { getActiveProfileId } from '@app/game';
import { getSessionState, subscribeSessionStore } from '@app/game/randomizer-client';
import { seedFactsFor } from '@app/game/run';
import type { Stop, Watch } from '../stream-feed.type';
import { watchGameEvents } from '../sources/watch-game-events';

const createSeedBook = (): { current: () => SeedCardFacts | null; watch: Watch } => {
  const listeners = new Set<() => void>();
  const state: { facts: SeedCardFacts | null; occasion: string; stops: Stop[] } = { facts: null, occasion: '', stops: [] };
  const refresh = (): void => {
    const profileId = getActiveProfileId();
    const occasion = `${profileId ?? ''}:${getSessionState().placement?.seed ?? ''}`;
    if (occasion === state.occasion) return;
    state.occasion = occasion;
    void (profileId === null ? Promise.resolve(null) : seedFactsFor(profileId)).catch(() => null).then((facts) => {
      if (state.occasion !== occasion) return;
      state.facts = facts;
      listeners.forEach((listener) => listener());
    });
  };
  const close = (): void => {
    state.stops.forEach((stop) => stop());
    state.stops = [];
    state.facts = null;
    state.occasion = '';
  };
  return {
    current: () => state.facts,
    watch: (listener) => {
      listeners.add(listener);
      if (listeners.size === 1) {
        state.stops = [subscribeSessionStore(refresh), watchGameEvents.profile(refresh)];
        refresh();
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) close();
      };
    },
  };
};

const seedBook = createSeedBook();

export { seedBook };
