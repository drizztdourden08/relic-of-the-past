/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { emptyDraft, groundHeights, packScene, withSlopes } from '../height-scene';
import type { GroundBase } from '../height-scene';
import { flameLamps } from './flame-lamps';
import { markRoof } from './mark-roof';
import { roomLevels } from './room-levels';
import { ROOM_SIDE, ROOM_SIZE } from './room-scene.constants';
import type { RoomLevels, RoomStep, ShownTiles } from './room-scene.type';
import { shownTiles } from './shown-tiles';

const packStep = ({ words }: ShownTiles, { isRoof }: RoomLevels, base: GroundBase): RoomStep => () => {
  const draft = emptyDraft(ROOM_SIDE, ROOM_SIDE);
  markRoof(draft.sky, isRoof);
  return { scene: packScene(draft, base, flameLamps(words)), base };
};

const heightStep = (shown: ShownTiles, levels: RoomLevels): RoomStep => () => {
  const heights = groundHeights(ROOM_SIZE, levels.tiles);
  return () => packStep(shown, levels, withSlopes(ROOM_SIZE, levels.tiles, heights));
};

const levelStep = (shown: ShownTiles, known: GroundBase | null): RoomStep => () => {
  const levels = roomLevels(shown);
  const isKnown = known?.tiles.every((level, cell) => level === levels.tiles[cell]) ?? false;
  return known && isKnown ? packStep(shown, levels, known) : heightStep(shown, levels);
};

const roomSceneInSteps = (tiles: AreaTiles, known: GroundBase | null): RoomStep => () => levelStep(shownTiles(tiles), known);

export { roomSceneInSteps };
