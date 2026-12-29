/* @layer bridge-wasm @kind logic */
import { getModule, readWalkField } from '@rotp/game-core';
import { isWallBetween } from '@rotp/play-modes';
import type { Spot } from '@rotp/play-modes';
import { FEET, TILE_PX, WALL_CELLS } from '../hide-and-seek.constants';

const createWallTest = () => {
  let readAt = '';
  let field: ReturnType<typeof readWalkField> = null;

  return (hider: Spot, seeker: Spot): boolean => {
    const { world, screen, entrance } = hider.place;
    const key = `${world}:${screen}:${entrance ?? ''}`;
    const core = getModule();
    if (key !== readAt && core) {
      field = readWalkField(core, true);
      readAt = key;
    }
    const ground = field;
    if (ground === null) return false;
    const { origin, cellAt } = ground;
    const feet = ({ x, y }: Spot) => ({ x: x + FEET.x, y: y + FEET.y });
    return isWallBetween(feet(hider), feet(seeker), ({ x, y }) => (
      WALL_CELLS.has(cellAt(hider.place.floor, Math.floor((y - origin.y) / TILE_PX), Math.floor((x - origin.x) / TILE_PX)))
    ));
  };
};

export { createWallTest };
