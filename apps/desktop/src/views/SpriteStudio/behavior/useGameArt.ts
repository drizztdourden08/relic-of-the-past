/* @layer renderer-hooks @kind logic */
import { useEffect, useState } from 'react';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SpriteStudioHost } from '../SpriteStudio.type';
import { gameArtOf } from './game-art-of';
import type { StudioArt } from './studio-art.type';

const useGameArt = (load: SpriteStudioHost['loadGameArt'], targets: readonly SpriteTargetRecord[]) => {
  const [art, setArt] = useState<Record<string, StudioArt>>({});

  useEffect(() => {
    let live = true;
    const run = async () => {
      for (const target of targets) {
        const extracted = await load(target).catch(() => null);
        if (!live) return;
        if (extracted) setArt((known) => ({ ...known, [target.id]: gameArtOf(extracted) }));
      }
    };
    void run();
    return () => {
      live = false;
    };
  }, [load, targets]);

  return art;
};

export { useGameArt };
