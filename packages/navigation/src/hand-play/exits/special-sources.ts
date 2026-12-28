/* @layer bridge-wasm @kind logic */
import { overworldTarget } from '../../crossings/resolve-target';
import { GRID, TILE_PX } from '../hand-play.constants';
import type { HandExitTarget } from '../hand-play.type';
import { worldTile } from '../world-tile';
import { BACK_ROOM, SPECIAL_FROM, SPECIAL_PLACES } from './exits.constants';
import type { ExitPass, ExitSource } from './exits.type';
import { handTarget } from './hand-target';
import { ringFronts } from './ring-fronts';
import { stepBack } from './step-back';
import { wayApproach } from './way-approach';

const targetOf = (room: number, cameFrom: number): HandExitTarget => {
  const place = SPECIAL_PLACES[room];
  const target = handTarget(overworldTarget(place?.overworld ?? cameFrom).target);
  return place?.name ? { ...target, screenId: null, name: place.name } : target;
};

const specialSources = ({ ground, origin, cameFrom, isSplit }: ExitPass): ExitSource[] => {
  const ways = ground.waysOut.filter(({ edge }) => edge.kind === 'room' && (edge.room ?? 0) >= SPECIAL_FROM);
  const rooms = [...new Set(ways.map(({ edge }) => edge.room ?? 0))];
  return rooms.flatMap((room): ExitSource[] => {
    const approach = wayApproach(ground, ({ edge }) => edge.kind === 'room' && edge.room === room);
    if (!approach) return [];
    const { at } = approach.stand;
    const isHere = !isSplit || (at.x >= origin.x && at.y >= origin.y && at.x < origin.x + GRID * TILE_PX && at.y < origin.y + GRID * TILE_PX);
    if (!isHere) return [];
    const tile = worldTile(origin, at);
    const target = targetOf(room, cameFrom);
    return [{
      id: room === BACK_ROOM ? 'special:back' : `special:${room}`,
      kind: 'edge',
      origin: 'exit-table',
      side: null,
      walk: approach.walk,
      label: target.name ?? 'special area',
      tile,
      target,
      sameRoom: false,
      fronts: ringFronts(tile),
      goals: [tile],
      approach: () => stepBack(ground, approach),
    }];
  });
};

export { specialSources };
