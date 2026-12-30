/* @layer renderer-lib @kind logic */
import type { PlaySession } from '@drizztdourden08/brock-randomizer/archipelago';
import { SILENT_MS } from './play-lobby.constants';

const createPresence = () => {
  const heardAt = new Map<string, number>();

  return {
    forget: (): void => heardAt.clear(),
    hear: (id: string): void => { heardAt.set(id, performance.now()); },
    of: (members: PlaySession['state']['members']): Set<string> => {
      const now = performance.now();
      const ids = new Set(members.map(({ id }) => id));
      for (const id of heardAt.keys()) if (!ids.has(id)) heardAt.delete(id);
      for (const { id, away } of members) {
        if (away === true) heardAt.set(id, -Infinity);
        else if ((heardAt.get(id) ?? -Infinity) === -Infinity) heardAt.set(id, now);
      }
      return new Set([...ids].filter((id) => now - (heardAt.get(id) ?? 0) < SILENT_MS));
    },
  };
};

export { createPresence };
