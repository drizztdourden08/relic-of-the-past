/* @layer renderer-hooks @kind logic */
import { useEffect, useState } from 'react';
import type { BuildingArt, SpriteStudioHost, StudioBuilding } from '../SpriteStudio.type';

const useBuildingArt = (load: SpriteStudioHost['loadBuildingArt'], buildings: readonly StudioBuilding[]) => {
  const [art, setArt] = useState<Record<string, BuildingArt>>({});
  const ids = buildings.map(({ id }) => id).join('\n');

  useEffect(() => {
    let live = true;
    const run = async () => {
      for (const id of ids === '' ? [] : ids.split('\n')) {
        const read = await load(id).catch(() => null);
        if (!live) return;
        if (read) setArt((known) => ({ ...known, [id]: read }));
      }
    };
    void run();
    return () => {
      live = false;
    };
  }, [ids, load]);

  return art;
};

export { useBuildingArt };
