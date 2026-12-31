/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { lightSwitches } from '../../light-switches';
import { withoutFire } from '../../real-fire';
import type { AreaTiles } from '../area-tiles';
import { emptyDraft, groundHeights, packScene, withSlopes } from '../height-scene';
import type { GroundBase } from '../height-scene';
import { addedLamps } from './added-lamps';
import { addedPicture } from './added-picture';
import { doorPixels } from './door-pixels';
import { floorUnder } from './floor-under';
import { fireGlow } from './fire-glow';
import { flameLamps } from './flame-lamps';
import { forgeLamps } from './forge-lamps';
import { glassPixels } from './glass-pixels';
import { hangWalks } from './hang-walks';
import { keepDoorways } from './keep-doorways';
import { levelDoorways } from './level-doorways';
import { longerPosts } from './longer-posts';
import { darkOpenings } from './dark-openings';
import { findFigures } from './find-figures';
import { markFires } from './mark-fires';
import { markFigures } from './mark-figures';
import { markRoof } from './mark-roof';
import { markStandingFeet } from './mark-standing-feet';
import { outsideCells } from './outside-cells';
import { outsidePixels } from './outside-pixels';
import { roomColorAt } from './room-color-at';
import { roomGlass } from './room-glass';
import { roomLamps } from './room-lamps';
import { roomLevels } from './room-levels';
import { ROOF_MARK, ROOM_SIDE, ROOM_SIZE, STANDING_HEIGHT } from './room-scene.constants';
import type { GlassPixel, RoomLevels, RoomSources, RoomStep, RoomWork } from './room-scene.type';
import { roomOpenness } from './room-openness';
import { roomWindows } from './room-windows';
import { shownTiles } from './shown-tiles';
import { shapeFigures } from './shape-figures';
import { surroundPixels } from './surround-pixels';
import { withStanding } from './with-standing';
import { withoutFigures } from './without-figures';

const packStep = (work: RoomWork, levels: RoomLevels, base: GroundBase): RoomStep => () => {
  const { tiles, shown, kinds, lights, added, fix } = work, surround = surroundPixels(tiles, fix.surround ?? []);
  const draft = emptyDraft(ROOM_SIDE, ROOM_SIDE);
  hangWalks(draft, work.room);
  const outside = outsideCells(levels.isRoof, fix);
  markRoof(draft.sky, outside);
  outsidePixels(draft.sky, outside, shown.pictures);
  keepDoorways(draft.sky, lights);
  for (const pixel of surround) draft.sky[pixel] = ROOF_MARK;
  draft.leaves.set(roomOpenness(levels.isWall));
  const colorAt = roomColorAt(tiles), pixelsOf = (light: RoomLight): GlassPixel[] => [...glassPixels(light, colorAt), ...doorPixels(light, colorAt)];
  const isFire = ({ kind }: RoomLight): boolean => kind === 'hearth', panes = lights.filter((light) => !isFire(light));
  const floor = floorUnder(tiles, shown, levels.isStanding);
  const figures = findFigures(tiles, shown.words, levels.isStanding);
  markStandingFeet(draft.feet, { ...levels, isStanding: withoutFigures(levels.isStanding, figures) }, floor);
  markFigures(draft.feet, figures);
  markFires(draft.glow, fireGlow(lights.filter(isFire), pixelsOf));
  const packed = packScene(draft, shapeFigures(base, levels, figures), [...flameLamps(shown.words, kinds), ...roomLamps(lights, kinds), ...forgeLamps(lights, kinds), ...addedLamps(added, kinds)]);
  return { scene: { ...packed, windows: roomWindows(lights, levels, pixelsOf), glass: roomGlass(panes.flatMap(pixelsOf)), added: addedPicture(work, { surround, floor: [...floor, ...darkOpenings(levels, lights, colorAt)], posts: lights.filter(({ kind }) => kind === 'door').flatMap((door) => longerPosts(door, colorAt)) }) }, base };
};

const heightStep = (work: RoomWork, levels: RoomLevels): RoomStep => () => {
  const floors = levels.tiles.map((level, cell) => (levels.isStanding[cell] === 1 && level !== null ? level - STANDING_HEIGHT : level));
  const heights = groundHeights(ROOM_SIZE, floors);
  return () => packStep(work, levels, levelDoorways(withStanding(withSlopes(ROOM_SIZE, floors, heights), levels), work.lights, roomColorAt(work.tiles)));
};

const levelStep = (work: RoomWork, known: GroundBase | null): RoomStep => () => {
  const levels = roomLevels(work.shown);
  const isKnown = known?.tiles.every((level, cell) => level === levels.tiles[cell]) ?? false;
  return known && isKnown ? packStep(work, levels, known) : heightStep(work, levels);
};

const roomSceneInSteps = (tiles: AreaTiles, sources: RoomSources, known: GroundBase | null): RoomStep => () => {
  const clean = lightSwitches.realFire ? withoutFire(tiles) : tiles;
  return levelStep({ tiles: clean, shown: shownTiles(clean), ...sources }, known);
};

export { roomSceneInSteps };
