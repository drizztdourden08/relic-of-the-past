/* @layer renderer-lib @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { wasmGetMapMemory, wasmGetMapMemoryKey } from '@rotp/game-core';
import type { MapFacts } from './map-view.type';

const LOOK_MS = 150;

const useMapFacts = (wanted: boolean): MapFacts | null => {
  const [key, setKey] = useState<number | null>(null);

  useEffect(() => {
    if (!wanted) return undefined;
    const look = (): void => setKey(wasmGetMapMemoryKey());
    look();
    const timer = setInterval(look, LOOK_MS);
    return () => clearInterval(timer);
  }, [wanted]);

  return useMemo(() => (wanted && key !== null ? wasmGetMapMemory() : null), [key, wanted]);
};

export { useMapFacts };
