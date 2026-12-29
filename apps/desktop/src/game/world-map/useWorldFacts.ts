/* @layer renderer-lib @kind hook */
import { useEffect, useState } from 'react';
import { wasmGetWorldMapFacts } from '@rotp/game-core';
import type { WorldMapFacts } from '@rotp/game-core';
import { LOOK_MS } from './world-lists.constants';

const useWorldFacts = (isWanted: boolean): WorldMapFacts | null => {
  const [facts, setFacts] = useState<{ key: string; now: WorldMapFacts | null }>({ key: '', now: null });

  useEffect(() => {
    if (!isWanted) return undefined;
    const look = (): void => {
      const now = wasmGetWorldMapFacts();
      const key = JSON.stringify(now);
      setFacts((before) => (before.key === key ? before : { key, now }));
    };
    look();
    const timer = setInterval(look, LOOK_MS);
    return () => clearInterval(timer);
  }, [isWanted]);

  return isWanted ? facts.now : null;
};

export { useWorldFacts };
