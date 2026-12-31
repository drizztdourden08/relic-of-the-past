/* @layer renderer-lib @kind logic */
import { isPicturePartOn } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { DRAWN_GROUND_PARTS } from './has-hd-ground.constants';

const hasHdGround = (settings: Pick<GameSettings, 'hdGround' | 'pictureParts'>): boolean => settings.hdGround && DRAWN_GROUND_PARTS.some((part) => isPicturePartOn(settings, part));

export { hasHdGround };
