/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useModsStore } from '@app/stores/mods-store';
import type { ModPiece } from '../ModHud.type';

const useModPieces = () => {
  const found = useModsStore((state) => state.found);
  const running = useModsStore((state) => state.running);
  const values = useModsStore((state) => state.hud);
  const pieces = useMemo((): ModPiece[] => running.flatMap((id) =>
    found.flatMap((one) => (one.ok && one.id === id ? one.mod.hud.map((piece) => ({ modId: id, piece })) : []))), [found, running]);
  return { pieces, values };
};

export { useModPieces };
