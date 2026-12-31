/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useModsStore } from '@app/stores/mods-store';
import { piecesOf } from './pieces-of';

const useModPieces = () => {
  const found = useModsStore((state) => state.found);
  const running = useModsStore((state) => state.running);
  const values = useModsStore((state) => state.hud);
  const pieces = useMemo(() => running.flatMap((id) => piecesOf(found, id)), [found, running]);
  return { pieces, values };
};

export { useModPieces };
