/* @layer shared-game @kind logic */
import { SPRITE_TARGETS } from './sprite-targets.constants';
import type { SpriteTargetRecord } from './types';

const allSpriteTargets = (): readonly SpriteTargetRecord[] => SPRITE_TARGETS;

export { allSpriteTargets };
