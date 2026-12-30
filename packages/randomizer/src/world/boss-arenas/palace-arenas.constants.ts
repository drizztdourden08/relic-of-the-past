/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { BossArena } from './boss-arenas.type';

const PALACE_ARENAS = {
  arrghus: {
    id: 'palace-arrghus', label: msg('randomizer-world:block.boss-shuffle.palace-arrghus'), usual: 'arrghus', floor: 'palace',
  },
  mothula: {
    id: 'palace-mothula', label: msg('randomizer-world:block.boss-shuffle.palace-mothula'), usual: 'mothula', floor: 'palace',
  },
  blind: {
    id: 'palace-blind', label: msg('randomizer-world:block.boss-shuffle.palace-blind'), usual: 'blind', floor: 'palace',
  },
  helmasaur: {
    id: 'palace-helmasaur', label: msg('randomizer-world:block.boss-shuffle.palace-helmasaur'), usual: 'helmasaur', floor: 'palace',
  },
} as const satisfies Record<string, BossArena>;

export { PALACE_ARENAS };
