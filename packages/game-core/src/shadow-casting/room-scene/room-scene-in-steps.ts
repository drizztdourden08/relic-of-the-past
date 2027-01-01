/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { withoutFire } from '../../real-fire/clean-tiles';
import type { AreaTiles } from '../area-tiles';
import { emptyDraft, faceSteps, groundHeights, packScene, withSlopes } from '../height-scene';
import type { BaseStep, GroundBase } from '../height-scene';
import { addedLamps } from './added-lamps';
import { addedPicture } from './added-picture';
import { doorFloorEdges } from './door-floor-edges';
import { doorPixels } from './door-pixels';
import { floorUnder } from './floor-under';
import { fireGlow } from './fire-glow';
import { flameLamps } from './flame-lamps';
import { floorLift } from './floor-lift';
import { forgeLamps } from './forge-lamps';
import { glassPixels } from './glass-pixels';
import { hangWalks } from './hang-walks';
import { keepWalls } from './keep-walls';
import { lampsOverLedges } from './lamps-over-ledges';
import { keepDoorways } from './keep-doorways';
import { levelDoorways } from './level-doorways';
import { longerPosts } from './longer-posts';
import { darkOpenings } from './dark-openings';
import { findFigures } from './find-figures';
import { markFires } from './mark-fires';
import { markOverhangs } from './mark-overhangs';
import { markFigures } from './mark-figures';
import { markRoof } from './mark-roof';
import { markStandingFeet } from './mark-standing-feet';
import { openLedges } from './open-ledges';
import { outsideCells } from './outside-cells';
import { outsidePixels } from './outside-pixels';
import { overhangShade } from './overhang-shade';
import { reachGain } from './reach-gain';
import { roomColorAt } from './room-color-at';
import { roomFloors } from './room-floors';
import { roomGlass } from './room-glass';
import { roomLamps } from './room-lamps';
import { roomLevels } from './room-levels';
import { LEDGE_LAMP, ROOF_MARK, ROOM_SIDE, ROOM_SIZE, STANDING_HEIGHT } from './room-scene.constants';
import type { GlassPixel, RoomLevels, RoomSources, RoomStep, RoomWork } from './room-scene.type';
import { roomOpenness } from './room-openness';
import { roomWindows } from './room-windows';
import { shownTiles } from './shown-tiles';
import { shapeFigures } from './shape-figures';
import { surroundPixels } from './surround-pixels';
import { underWalks } from './under-walks';
import { withStanding } from './with-standing';
import { withoutFigures } from './without-figures';

const packStep = (work: RoomWork, levels: RoomLevels, base: GroundBase): RoomStep => () => {
  const { tiles, shown, kinds, lights, added, fix } = work, surround = surroundPixels(tiles, fix.surround ?? []);
  const draft = emptyDraft(ROOM_SIDE, ROOM_SIDE);
  hangWalks(draft, levels);
  const outside = outsideCells(levels.isRoof, fix);
  markRoof(draft.sky, outside);
  outsidePixels(draft.sky, outside, shown.pictures);
  keepDoorways(draft.sky, lights);
  for (const pixel of surround) draft.sky[pixel] = ROOF_MARK;
  draft.leaves.set(roomOpenness(levels.isWall));
  const colorAt = roomColorAt(tiles), edges = doorFloorEdges(lights, colorAt);
  const floorAt = (x: number, y: number) => edges.get(y * ROOM_SIDE + x) ?? colorAt(x, y);
  const pixelsOf = (light: RoomLight): GlassPixel[] => [...glassPixels(light, colorAt), ...doorPixels(light, floorAt)];
  const isFire = ({ kind }: RoomLight): boolean => kind === 'hearth', panes = lights.filter((light) => !isFire(light));
  const floor = floorUnder(tiles, shown, levels.isStanding);
  const figures = findFigures(tiles, shown.words, levels.isStanding);
  markStandingFeet(draft.feet, { ...levels, isStanding: withoutFigures(levels.isStanding, figures) }, floor);
  markFigures(draft.feet, figures);
  const shade = overhangShade(levels);
  markOverhangs(draft.water, shade, draft.feet);
  markFires(draft.glow, fireGlow(lights.filter(isFire), pixelsOf, work.realFire));
  const lamps = [...flameLamps(shown.words, kinds), ...roomLamps(lights, kinds), ...forgeLamps(lights, kinds, work.realFire), ...addedLamps(added, kinds)];
  const reaching = lampsOverLedges(lamps, levels), gain = reachGain(lamps, reaching, levels);
  const packed = packScene(draft, underWalks(shapeFigures(openLedges(base), levels, figures), levels), reaching), lift = floorLift(shade, levels) / (1 + LEDGE_LAMP.dims * gain);
  return { scene: { ...packed, lift, windows: roomWindows(lights, levels, pixelsOf), glass: roomGlass(panes.flatMap(pixelsOf)), added: addedPicture(work, { surround, edges, floor: [...floor, ...darkOpenings(levels, lights, colorAt)], posts: lights.filter(({ kind }) => kind === 'door').flatMap((door) => longerPosts(door, colorAt, work.correctsSprites)) }) }, base };
};

const faceStep = (work: RoomWork, levels: RoomLevels, { plain, step }: { plain: GroundBase; step: BaseStep }): RoomStep => () => {
  const made = step();
  if (typeof made === 'function') return faceStep(work, levels, { plain, step: made });
  const kept = underWalks(withStanding(keepWalls(made, plain, levels), levels), levels);
  return packStep(work, levels, levelDoorways(kept, levels, { lights: work.lights, colorAt: roomColorAt(work.tiles) }));
};

const heightStep = (work: RoomWork, levels: RoomLevels): RoomStep => () => {
  const { isStanding, isRoof, tiles } = levels;
  const floors = tiles.map((level, cell) => (isStanding[cell] === 1 && typeof level === 'number' ? level - STANDING_HEIGHT : level));
  const isFloor = (cell: number): boolean => typeof floors[cell] === 'number' && isRoof[cell] !== 1;
  const level = floors.map((floor, cell) => {
    if (isFloor(cell)) return 0;
    return isRoof[cell] === 1 ? floor ?? null : null;
  });
  const flat = groundHeights(ROOM_SIZE, level);
  return () => {
    const plain = withSlopes(ROOM_SIZE, level, flat), walked = floors.map((floor, cell) => (isRoof[cell] === 1 ? null : floor));
    const step = faceSteps(ROOM_SIZE, withSlopes(ROOM_SIZE, floors, groundHeights(ROOM_SIZE, floors)), walked);
    return faceStep(work, levels, { plain, step });
  };
};

const levelStep = (work: RoomWork, known: GroundBase | null): RoomStep => () => {
  const levels = roomLevels(work.shown, roomFloors(work.room));
  const isKnown = known?.tiles.every((level, cell) => level === levels.tiles[cell]) ?? false;
  return known && isKnown ? packStep(work, levels, known) : heightStep(work, levels);
};

const roomSceneInSteps = (tiles: AreaTiles, sources: RoomSources, known: GroundBase | null): RoomStep => () => {
  const clean = sources.realFire && !sources.lights.some(({ kind }) => kind === 'furnace') ? withoutFire(tiles) : tiles;
  return levelStep({ tiles: clean, shown: shownTiles(clean), ...sources }, known);
};

export { roomSceneInSteps };
