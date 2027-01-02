/* @layer bridge-wasm @kind logic */
import { openBeside } from '../../fluid/place-tiles';
import type { LandBeside } from '../../land-builder';
import { copyTiles } from '../../land-builder/copy-tiles';
import type { NextLand } from '../../next-land/next-land.type';
import type { ExitOrder } from './create-exit-ahead.type';
import type { LiveFrame } from './live-scene.type';

const openExit = ({ core, project }: LiveFrame, land: NextLand, isJoined: boolean): ExitOrder | null => {
  const tiles = land.tiles(), beside: LandBeside[] = [];
  if (!core.room || !tiles) return null;
  return {
    room: core.room.index, stage: core.stage, center: land.exitCenter ?? null, home: land.home, isJoined,
    order: { area: land.area, project, tiles: copyTiles(tiles), beside: isJoined ? beside : undefined },
    neighbors: isJoined ? openBeside(land.area) : [], beside, next: 0, ready: false,
  };
};

export { openExit };
