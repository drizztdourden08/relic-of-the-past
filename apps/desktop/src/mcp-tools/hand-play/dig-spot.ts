/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore, WalkNode } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { tilePixel, UNROUTED } from '@rotp/navigation';
import type { WalkGround } from '@rotp/navigation';
import { BLOCK_SPAN, DIG_GAME, DIG_NOTE, DUG_BLOCK, SOIL_ATTR } from './dig-spot.constants';
import { SCREEN_TILES } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { CELL } from './object-kinds.constants';
import type { CheckSpot } from './screen-checks.type';

const nearestSoil = ({ field, routes }: WalkGround, attrs: Uint8Array, blocks: Uint16Array): WalkNode | undefined => {
  const blockUnder = ({ row, col }: WalkNode): number => blocks[Math.floor((row + 1) / CELL) * BLOCK_SPAN + Math.floor((col + 1) / CELL)] ?? 0;
  const soil = field.nodes.filter((node) => routes.costOf(node) < UNROUTED && node.at.y < DIG_GAME.bottom
    && attrs[node.row * SCREEN_TILES + node.col] === SOIL_ATTR && blockUnder(node) !== DUG_BLOCK);
  return soil.sort((one, other) => routes.costOf(one) - routes.costOf(other))[0];
};

const isDigGame = ({ kind, gameId }: CheckRecord, area: number): boolean =>
  kind === 'dig' && gameId.owScreen === DIG_GAME.area && area === DIG_GAME.area;

const digSpot = (core: DevCore, check: CheckRecord, live: LiveScreen): CheckSpot | null => {
  const { report, screen: { origin }, ground, quarters: [home] } = live;
  if (!isDigGame(check, report.index) || !home?.tiles) return null;
  const { blocks, floors: [attrs] } = home.tiles;
  if (!blocks || !attrs) return null;
  const nearest = nearestSoil(ground, attrs, blocks);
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
