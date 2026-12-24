/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { linkStartTile } from '../pathfinding/link-start-tile';
import type { WorldPoint } from './hand-play.type';

const worldTile = (origin: WorldPoint, world: WorldPoint): GridPos =>
  linkStartTile({ linkX: world.x, linkY: world.y, screenWorldX: origin.x, screenWorldY: origin.y });

export { worldTile };
