/* @layer renderer-lib @kind logic */
import { isPicturePartOn } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { showsSlidingTrap } from '../environment-sprites/shows-sliding-trap';
import { DRAWN_GROUND_PARTS } from './has-hd-ground.constants';

const hasHdGround = (settings: GameSettings): boolean => settings.hdGround && (showsSlidingTrap(settings) || DRAWN_GROUND_PARTS.some((part) => isPicturePartOn(settings, part)));

export { hasHdGround };
