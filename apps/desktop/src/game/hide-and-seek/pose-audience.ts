/* @layer bridge-wasm @kind logic */
import { gameOfTable, mayGetPlace } from '@rotp/play-modes';
import type { Audience } from './hide-link.type';
import { isTogether } from './is-together';
import type { AudienceAsk } from './pose-audience.type';

const poseAudience = ({ me, tables, names, poses }: AudienceAsk): Audience => {
  const table = tables.table();
  if (table === null) return 'everybody';
  const game = gameOfTable(table, tables.now());
  if (!game.players.some(({ id }) => id === me)) return 'everybody';
  return game.players.flatMap(({ id }) => {
    const channelId = names.idOf(id);
    if (id === me || channelId === undefined) return [];
    return mayGetPlace({ game, me, other: id, isSamePlace: isTogether(poses.get(id)) }) ? [channelId] : [];
  });
};

export { poseAudience };
