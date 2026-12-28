/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore, WalkNode } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { tilePixel, UNROUTED } from '@rotp/navigation';
import { DIG_GAME, DIG_NOTE, DUG_BLOCK, SOIL_ATTR } from './dig-spot.constants';
import { SCREEN_TILES } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { CELL } from './object-kinds.constants';
import type { CheckSpot } from './screen-checks.type';

const BLOCK_SPAN = SCREEN_TILES / CELL;

const digSpot = (core: DevCore, { kind, gameId }: CheckRecord, live: LiveScreen): CheckSpot | null => {
  const { report, screen: { origin }, ground: { field, routes }, quarters: [home] } = live;
  const tiles = home?.tiles;
  const attrs = tiles?.floors[0];
  if (kind !== 'dig' || gameId.owScreen !== DIG_GAME.area || report.index !== DIG_GAME.area || !tiles?.blocks || !attrs) return null;
  const { blocks } = tiles;
  const blockUnder = ({ row, col }: WalkNode): number => blocks[Math.floor((row + 1) / CELL) * BLOCK_SPAN + Math.floor((col + 1) / CELL)] ?? 0;
  const soil = field.nodes.filter((node) => routes.costOf(node) < UNROUTED && node.at.y < DIG_GAME.bottom
    && attrs[node.row * SCREEN_TILES + node.col] === SOIL_ATTR && blockUnder(node) !== DUG_BLOCK);
  const [nearest] = soil.sort((one, other) => routes.costOf(one) - routes.costOf(other));
  const dug = [...blocks].flatMap((block, at) => (block === DUG_BLOCK
    ? [tilePixel(origin, { row: Math.floor(at / BLOCK_SPAN) * CELL, col: (at % BLOCK_SPAN) * CELL })] : []));
  const read = (address: number): number => devMemory.read(core, 'ram', address);
  return {
    tile: nearest ? { row: nearest.row, col: nearest.col } : null,
    position: nearest?.at ?? null,
    floor: 'upper',
    reachable: nearest !== undefined,
    note: DIG_NOTE,
    dig: { gameOn: read(DIG_GAME.onRam) !== 0, digs: read(DIG_GAME.digsRam), prizeOut: read(DIG_GAME.prizeRam) !== 0, dug },
  };
};

export { digSpot };
