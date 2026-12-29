/* @layer renderer-hooks @kind logic */
import { useEffect, useState } from 'react';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SpriteStudioHost } from '../SpriteStudio.type';
import { loadedArt } from './loaded-art';
import type { StudioArt } from './studio-art.type';

const useGameArt = (load: SpriteStudioHost['loadGameArt'], targets: readonly SpriteTargetRecord[]) => {
  const [art, setArt] = useState<Record<string, StudioArt>>({});

  useEffect(() => {
    let live = true;
    void Promise.all(targets.map((target) => loadedArt(load, target))).then((found) => {
      if (live) setArt(Object.fromEntries(found.flat()));
    });
    return () => {
      live = false;
    };
  }, [load, targets]);

  return art;
};

export { useGameArt };
