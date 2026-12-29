/* @layer renderer-lib @kind hook */
import { useEffect, useMemo } from 'react';
import { decodeMapMemory, isCoreReady, wasmGetMapMemoryBytes } from '@rotp/game-core';
import { useMapMemoryStore } from '@app/stores/map-memory-store';
import { bytesText } from '@app/stream-stores/bytes-text';
import { LOOK_MS } from './map-view.constants';
import type { MapFacts } from './map-view.type';

const lookAtMemory = (): void => {
  if (!isCoreReady()) return;
  const bytes = wasmGetMapMemoryBytes();
  useMapMemoryStore.getState().remember(bytes && bytesText.write(bytes));
};

const useMapFacts = (wanted: boolean): MapFacts | null => {
  const memory = useMapMemoryStore((s) => s.memory);

  useEffect(() => {
    if (!wanted) return undefined;
    lookAtMemory();
    const timer = setInterval(lookAtMemory, LOOK_MS);
    return () => clearInterval(timer);
  }, [wanted]);

  return useMemo(() => (wanted && memory !== null ? decodeMapMemory(bytesText.read(memory)) : null), [memory, wanted]);
};

export { useMapFacts };
