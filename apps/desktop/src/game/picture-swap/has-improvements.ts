/* @layer renderer-lib @kind logic */
import { wasmGetViewportInfo } from '@rotp/game-core';
import { isPictureGroupOn, isPicturePartOn, PART_GROUPS, PICTURE_PARTS } from '@rotp/features';
import type { GameSettings, PicturePartGroup } from '@rotp/features';
import { hasHdGround } from './has-hd-ground';

const hasPartOf = (settings: GameSettings, group: PicturePartGroup): boolean => {
  if (!isPictureGroupOn(settings, group)) return false;
  const hasShowers = group === 'weather' && settings.rainShowers !== 'off';
  return hasShowers || PICTURE_PARTS.some((part) => PART_GROUPS[part] === group && isPicturePartOn(settings, part));
};

const hasImprovements = (settings: GameSettings): boolean => {
  if (settings.vanillaSafe) return false;
  const viewport = wasmGetViewportInfo();
  const isWide = viewport !== null && viewport.extraLeftRight + viewport.extraTopBottom > 0;
  return settings.postProcessingShadows || hasHdGround(settings) || settings.seasons !== 'off' || hasPartOf(settings, 'water') || hasPartOf(settings, 'weather') || (settings.overworldEdgeEffect && isWide);
};

export { hasImprovements };
