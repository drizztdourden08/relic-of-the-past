/* @layer renderer-hud @kind logic */
import type { HudHeroPose } from '@rotp/hud';
import type { HudHeroFrame, HudMenuHero } from '../../../behavior/hud-menu-drawing.type';
import { PLAIN_POSES } from './equipped-poses.constants';

const heroFrame = ({ poses }: HudMenuHero, pose: HudHeroPose): HudHeroFrame | undefined => (
  poses[PLAIN_POSES[pose] ?? pose] ?? poses.stand
);

export { heroFrame };
