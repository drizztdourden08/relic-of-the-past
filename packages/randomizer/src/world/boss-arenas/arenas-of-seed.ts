/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { fourSwordPalaceOf } from '../four-sword-palace/four-sword-palace-of';
import { settingOfPlace, settingOfValues } from '../setting-pattern';
import { ARENA_BLOCK } from './arena-block.constants';
import { ARENA_BOSSES } from './arena-bosses.constants';
import { BOSS_ARENAS } from './boss-arenas.constants';
import { fitsArena } from './fits-arena';
import { shareBosses } from './share-bosses';
import type { PartialOptionValues } from '../options.type';
import type { BossArena, BossId, SeedArenas } from './boss-arenas.type';

const arenasOfSeed = (seed: string, values: PartialOptionValues): SeedArenas | undefined => {
  const setting = settingOfValues(ARENA_BLOCK, values);
  const hasPalace = fourSwordPalaceOf(values);
  const asked = BOSS_ARENAS
    .filter(({ floor }) => hasPalace || floor !== 'palace')
    .map((arena) => ({ arena, boss: settingOfPlace(setting, arena.id).boss }));
  const joins = ARENA_BOSSES.map(({ id }) => id).filter((id) => setting.common.joins.includes(id));
  const drawn = shareBosses(createRng(`${seed}:boss-arenas`), {
    arenas: asked.filter(({ boss }) => boss === 'by-seed').map(({ arena }) => arena), joins, once: setting.common.often !== 'any',
  });
  const standsIn = (arena: BossArena, choice: string): BossId => {
    const chosen = ARENA_BOSSES.find(({ id }) => id === choice)?.id ?? drawn.get(arena.id) ?? arena.usual;
    return fitsArena(arena, chosen) ? chosen : arena.usual;
  };
  const guests = asked.flatMap(({ arena, boss }) => {
    const guest = standsIn(arena, boss);
    return guest === arena.usual ? [] : [[arena.id, guest] as const];
  });
  return guests.length === 0 ? undefined : Object.fromEntries(guests);
};

export { arenasOfSeed };
