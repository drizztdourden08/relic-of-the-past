/* @layer bridge-wasm @kind logic */
import type { LightKind } from '../../shadow-casting-types';
import type { AreaTiles } from '../area-tiles';
import { emptyDraft, groundHeights, packScene, withSlopes } from '../height-scene';
import type { GroundBase } from '../height-scene';
import { flameLamps } from './flame-lamps';
import { hangWalks } from './hang-walks';
import { markRoof } from './mark-roof';
import { roomLevels } from './room-levels';
import { ROOM_SIDE, ROOM_SIZE, STANDING_HEIGHT } from './room-scene.constants';
import type { RoomLevels, RoomStep, RoomWork } from './room-scene.type';
import { shownTiles } from './shown-tiles';
import { withStanding } from './with-standing';

const packStep = ({ room, shown, kinds }: RoomWork, { isRoof }: RoomLevels, base: GroundBase): RoomStep => () => {
  const draft = emptyDraft(ROOM_SIDE, ROOM_SIDE);
  markRoof(draft.sky, isRoof);
  hangWalks(draft, room);
  return { scene: packScene(draft, base, flameLamps(shown.words, kinds)), base };
};

const heightStep = (work: RoomWork, levels: RoomLevels): RoomStep => () => {
  const floors = levels.tiles.map((level, cell) => (levels.isStanding[cell] === 1 && level !== null ? level - STANDING_HEIGHT : level));
  const heights = groundHeights(ROOM_SIZE, floors);
  return () => packStep(work, levels, withStanding(withSlopes(ROOM_SIZE, floors, heights), levels));
};

const levelStep = (work: RoomWork, known: GroundBase | null): RoomStep => () => {
  const levels = roomLevels(work.shown);
  const isKnown = known?.tiles.every((level, cell) => level === levels.tiles[cell]) ?? false;
  return known && isKnown ? packStep(work, levels, known) : heightStep(work, levels);
};

const roomSceneInSteps = (tiles: AreaTiles, kinds: readonly LightKind[], known: GroundBase | null, room: number): RoomStep =>
  () => levelStep({ room, shown: shownTiles(tiles), kinds }, known);

export { roomSceneInSteps };
