/* @layer renderer-lib @kind logic */
import type { BxelSession, StudioBxelFollow } from './studio-bxel.type';

const followOf = ({ packId, target, link, returned }: BxelSession): StudioBxelFollow => ({
  packId,
  targetId: target.id,
  sent: {
    pictures: new Set(link.pictures.map(({ pose }) => pose)).size,
    animations: target.animations.length,
    palettes: target.palettes.length,
  },
  returned,
});

export { followOf };
