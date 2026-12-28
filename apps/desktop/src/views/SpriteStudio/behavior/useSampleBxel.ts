/* @layer renderer-hooks @kind logic */
import { useMemo, useState } from 'react';
import { allSpriteTargets } from '@rotp/game-data';
import type { BxelReturn } from '@rotp/packs';
import type { StudioBxelFollow, StudioBxelHost } from '../SpriteStudio.type';

const useSampleBxel = (returnOf?: (targetId: string) => BxelReturn | null): StudioBxelHost => {
  const [follow, setFollow] = useState<StudioBxelFollow | null>(null);

  return useMemo((): StudioBxelHost => ({
    follow,
    open: (packId, targetId) => {
      const target = allSpriteTargets().find((candidate) => candidate.id === targetId);
      if (!target) return;
      const sent = { pictures: target.poses.length, animations: target.animations.length, palettes: target.palettes.length };
      setFollow({ packId, targetId, sent, returned: returnOf?.(targetId) ?? null });
    },
    stopFollowing: () => setFollow(null),
    takeBack: () => setFollow((known) => known && { ...known, returned: null }),
  }), [follow, returnOf]);
};

export { useSampleBxel };
