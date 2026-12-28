/* @layer renderer-app @kind logic */
import { hitDamage } from '@rotp/game-core';
import type { DevCore, LiveSprite } from '@rotp/game-core';
import { WEAPONS } from './fight.constants';
import type { HitCount } from './fight.type';

const hitCount = (core: DevCore, { slot, health }: LiveSprite): HitCount => {
  const damage = hitDamage(core, slot);
  if (damage > 0) return { hits: Math.max(1, Math.ceil(health / damage)) };
  return { hits: null, hurtBy: Object.keys(WEAPONS).filter((name) => hitDamage(core, slot, WEAPONS[name]) > 0) };
};

export { hitCount };
