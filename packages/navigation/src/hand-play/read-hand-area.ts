/* @layer bridge-wasm @kind logic */
import type { WalkField } from '@rotp/game-core';
import { overworldOrigin } from '../flood/world-origin';
import { areaQuarters } from './area-quarters';
import { entranceMats } from './exits/entrance-mats';
import { nearWhirlpool } from './exits/near-whirlpool';
import { TILE_PX } from './hand-play.constants';
import type { HandArea, HandAreaQuery, WorldPoint } from './hand-play.type';
import { obstacleFinder } from './obstacles/obstacle-finder';
import { getRoomDoors } from '../simulator/interactables';
import { doorThings } from './room/door-things';
import { quarterScreen } from './quarter-screen';
import { walkGround } from './routes/walk-ground';
import type { NodeTest } from './routes/walk-routes.type';

const matsAround = ({ nodes }: WalkField, screens: readonly number[]): NodeTest => {
  const isMat = entranceMats(screens, null);
  const [home] = nodes;
  const ahead = (home?.edges ?? []).flatMap(({ to }) => (to === null ? [] : nodes[to] ?? []));
  return home && ahead.length > 0 && ahead.every(isMat) ? entranceMats(screens, home.at) : isMat;
};

const readHandArea = (query: HandAreaQuery): HandArea => {
  const { field, view, room, indoors, index, world, whirlpools } = query;
  const { own, others } = areaQuarters(query);
  const isMat: NodeTest = indoors ? () => false : matsAround(field, [own, ...others]);
  const live = whirlpools.filter((whirlpool) => !nearWhirlpool(world, whirlpool));
  const isBarred: NodeTest = (node) => isMat(node) || live.some((whirlpool) => nearWhirlpool(node.at, whirlpool));
  const ground = walkGround(field, isBarred);
  const doors = indoors ? doorThings(field, getRoomDoors(index), room) : [];
  const obstacles = obstacleFinder({ ground, isSolid: view.isSolid, things: [...view.things, ...doors] });
  const isSplit = others.length > 0;
  const originOf = (screenIndex: number): WorldPoint => (isSplit ? overworldOrigin(screenIndex) : field.origin);
  const screens = [own, ...others].map((screenIndex) => {
    const origin = originOf(screenIndex);
    const base = { row: (origin.y - field.origin.y) / TILE_PX, col: (origin.x - field.origin.x) / TILE_PX };
    return quarterScreen({ screenIndex, origin, base, isSplit, ground, obstacles }, query);
  });
  const [home] = field.nodes;
  const base = screens[0]?.base ?? { row: 0, col: 0 };
  return { start: { row: (home?.row ?? 0) - base.row, col: (home?.col ?? 0) - base.col }, ground, screens, obstacles, isBarred };
};

export { readHandArea };
