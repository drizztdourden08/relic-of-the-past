/* @layer renderer-hud @kind logic */
import type { HeroPicture } from '@app/game/hero-picture';
import type { HudMenuHero } from '../../../behavior/hud-menu-drawing.type';
import type { HeroMoment } from '../HudDrawnNode.type';
import { EQUIPPED_POSES } from './equipped-poses.constants';

const equippedPicture = (hero: HudMenuHero | null | undefined, { pose, tick }: HeroMoment): HeroPicture | null => {
  const kind = EQUIPPED_POSES[pose];
  return kind ? hero?.equipped?.(kind, tick) ?? null : null;
};

export { equippedPicture };
