/* @layer shared-game @kind logic */
import { SPRITE_TARGETS } from './sprite-targets.constants';
import type { SpriteTargetRecord } from './types';

const getSpriteTarget = (id: string): SpriteTargetRecord | undefined => SPRITE_TARGETS.find((target) => target.id === id);

export { getSpriteTarget };
