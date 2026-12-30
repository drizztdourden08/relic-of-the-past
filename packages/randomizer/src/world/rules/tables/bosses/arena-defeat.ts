/* @layer shared-game @kind logic */
import { ARENA_BOSSES, fitsArena } from '../../../boss-arenas';
import { compileRule } from '../../rule-eval';
import { seedIs, when } from '../../rule-node-build';
import { seedKey } from '../../seeded-price';
import { bossDefeatOf } from './boss-defeat-of';
import type { BossArena } from '../../../boss-arenas';
import type { RuleNode } from '../../rule-node.type';
import type { Rule } from '../../../world.type';

const actorOf = (arena: BossArena) => {
  const boss = ARENA_BOSSES.find(({ id }) => id === arena.usual);
  if (boss === undefined) throw new Error(`no boss for arena: ${arena.id}`);
  return boss.actor;
};

const arenaDefeat = (arena: BossArena): Rule => compileRule(
  ARENA_BOSSES
    .filter(({ id }) => id !== arena.usual && fitsArena(arena, id))
    .reduceRight<RuleNode>(
      (otherwise, { id, actor }) => when(seedIs(seedKey.arenaBoss(arena.id), id), bossDefeatOf(actor).node, otherwise),
      bossDefeatOf(actorOf(arena)).node,
    ),
);

export { arenaDefeat };
