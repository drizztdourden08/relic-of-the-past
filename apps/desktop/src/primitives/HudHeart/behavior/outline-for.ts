/* @layer renderer-hud @kind logic */
import { ARMOR_OUTLINE_STEPS, PLAIN_OUTLINE } from '../HudHeart.constants';

const outlineFor = (armorPercent: number): string =>
  ARMOR_OUTLINE_STEPS.find((step) => armorPercent >= step.from)?.color ?? PLAIN_OUTLINE;

export { outlineFor };
