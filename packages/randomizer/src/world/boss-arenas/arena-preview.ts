/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { settingOfPlace } from '../setting-pattern';
import { ARENA_BOSSES } from './arena-bosses.constants';
import { BOSS_ARENAS } from './boss-arenas.constants';
import { fitsArena } from './fits-arena';
import type { BlockSetting } from '../setting-pattern';

const arenaPreview = (setting: BlockSetting): readonly Text[] => {
  const asked = BOSS_ARENAS.map((arena) => ({ arena, boss: settingOfPlace(setting, arena.id)['boss'] }));
  const bySeed = asked.filter(({ boss }) => boss === 'by-seed');
  const drawn = bySeed.filter(({ arena }) => arena.floor !== 'palace').length;
  const palace = bySeed.length - drawn;
  const chosen = asked.flatMap(({ arena, boss }) => {
    const named = ARENA_BOSSES.find(({ id }) => id === boss);
    return named === undefined || !fitsArena(arena, named.id) ? [] : [{ arena, boss: named }];
  });
  if (bySeed.length === 0 && chosen.length === 0) return [msg('randomizer-world:block.boss-shuffle.preview.original')];
  const often = setting.common['often'] === 'any' ? 'any' : 'once';
  return [
    ...(drawn === 0 ? [] : [msg('randomizer-world:block.boss-shuffle.preview.drawn', { count: drawn, often })]),
    ...(palace === 0 ? [] : [msg('randomizer-world:block.boss-shuffle.preview.palace', { count: palace })]),
    msg('randomizer-world:block.boss-shuffle.preview.logic'),
    ...chosen.map(({ arena, boss }) => msg('randomizer-world:block.boss-shuffle.preview.chosen', {
      get place() { return optionText(arena.label); }, get boss() { return optionText(boss.label); },
    })),
  ];
};

export { arenaPreview };
