/* @layer shared-game @kind logic */
import { refusalOf } from './refusal-of';
import type { BossArena, BossId } from './boss-arenas.type';

const fitsArena = (arena: BossArena, boss: BossId): boolean => refusalOf(arena, boss) === undefined;

export { fitsArena };
