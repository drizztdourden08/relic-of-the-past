/* @layer renderer-lib @kind logic */
import { SILENT_MS } from './play-lobby.constants';

const createPresence = () => {
  const heardAt = new Map<string, number>();

  return {
    forget: (): void => heardAt.clear(),
    hear: (id: string): void => { heardAt.set(id, performance.now()); },
    of: (members: readonly string[]): Set<string> => {
      const now = performance.now();
      for (const id of heardAt.keys()) if (!members.includes(id)) heardAt.delete(id);
      for (const id of members) if (!heardAt.has(id)) heardAt.set(id, now);
      return new Set(members.filter((id) => now - (heardAt.get(id) ?? 0) < SILENT_MS));
    },
  };
};

export { createPresence };
