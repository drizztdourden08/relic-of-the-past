/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { getDungeon } from '@rotp/game-data';
import type { DungeonId } from '@rotp/game-data';
import { textOf } from '@app/shell/text-bridge';
import { recordText } from '../record-text-of';
import { ARENA_ROOMS } from './arena-rooms.constants';
import { metBossName } from './met-boss-name';
import type { ArenaName } from './arena-names.type';

const placeOf = (id: DungeonId): string => recordText('place', id, getDungeon(id).name);

const unmetBoss = (order: number | undefined): string =>
  textOf(order === undefined ? msg('randomizer-world:block.boss-shuffle.boss') : msg('randomizer-rotp:arena.boss-number', { number: order }));

const beatenText = (place: string, note: string | undefined): string =>
  textOf(note === undefined ? msg('randomizer-rotp:arena.beaten', { place }) : msg('randomizer-rotp:arena.beaten-note', { place, note }));

const arenaText = ({ arena, form }: ArenaName): string => {
  const { place: dungeonId, order } = ARENA_ROOMS[arena];
  const place = placeOf(dungeonId);
  const met = metBossName(arena);
  if (form === 'beaten') return beatenText(place, met ?? order?.toString());
  const boss = met ?? unmetBoss(order);
  if (form === 'room') return boss;
  return textOf(form === 'pedestal' ? msg('randomizer-rotp:arena.pedestal', { place, boss }) : msg('randomizer-rotp:arena.place', { place, boss }));
};

export { arenaText };
