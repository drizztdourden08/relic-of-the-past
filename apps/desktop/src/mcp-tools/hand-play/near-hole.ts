/* @layer renderer-app @kind logic */
import type { Point, WalkFloor } from '@rotp/game-core';
import type { HandExit } from '@rotp/navigation';
import { HITBOX_TOP_PX, HOLE_REACH_TILES, SQUARE, TILE_PX } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { pixelGap } from './pixel-gap';

const nearHole = ({ report, screen, ground: { origin, span, field } }: LiveScreen, { position }: HandExit, world: Point): Point | null => {
  const floor: WalkFloor = report.layer === 'lower' ? 1 : 0;
  const rowOf = (y: number): number => Math.floor((y - origin.y) / TILE_PX);
  const colOf = (x: number): number => Math.floor((x - origin.x) / TILE_PX);
  const isHole = (row: number, col: number): boolean => SQUARE.every(([down, right]) => field.cellAt(floor, row + down, col + right) === 'pit');
  const isNamed = (row: number, col: number): boolean => screen.indoors
    || (Math.abs(row - rowOf(position.y)) <= HOLE_REACH_TILES && Math.abs(col - colOf(position.x)) <= HOLE_REACH_TILES);
  const squares = Array.from({ length: span * span }, (_unused, at) => ({ row: Math.floor(at / span), col: at % span }))
    .filter(({ row, col }) => isNamed(row, col) && isHole(row, col))
    .map(({ row, col }) => ({ x: origin.x + col * TILE_PX, y: origin.y + row * TILE_PX - HITBOX_TOP_PX }))
    .sort((one, other) => pixelGap(one, world) - pixelGap(other, world));
  return squares[0] ?? null;
};

export { nearHole };
