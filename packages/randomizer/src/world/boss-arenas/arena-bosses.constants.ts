/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ArenaBoss } from './boss-arenas.type';

const ARENA_BOSSES: readonly ArenaBoss[] = [
  { id: 'armos', actor: 'actor-138', label: msg('randomizer-world:block.boss-shuffle.boss.armos') },
  { id: 'lanmolas', actor: 'actor-139', label: msg('randomizer-world:block.boss-shuffle.boss.lanmolas') },
  { id: 'moldorm', actor: 'actor-137', label: msg('randomizer-world:block.boss-shuffle.boss.moldorm') },
  { id: 'helmasaur', actor: 'actor-143', label: msg('randomizer-world:block.boss-shuffle.boss.helmasaur') },
  { id: 'arrghus', actor: 'actor-142', label: msg('randomizer-world:block.boss-shuffle.boss.arrghus') },
  { id: 'mothula', actor: 'actor-141', label: msg('randomizer-world:block.boss-shuffle.boss.mothula') },
  { id: 'blind', actor: 'actor-149', label: msg('randomizer-world:block.boss-shuffle.boss.blind') },
  { id: 'kholdstare', actor: 'actor-144', label: msg('randomizer-world:block.boss-shuffle.boss.kholdstare') },
  { id: 'vitreous', actor: 'actor-145', label: msg('randomizer-world:block.boss-shuffle.boss.vitreous') },
  { id: 'trinexx', actor: 'actor-146', label: msg('randomizer-world:block.boss-shuffle.boss.trinexx') },
];

export { ARENA_BOSSES };
