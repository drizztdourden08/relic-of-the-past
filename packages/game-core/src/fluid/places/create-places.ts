/* @layer bridge-wasm @kind logic */
import { areLandsReady } from '../place-tiles';
import { createBesidePainter } from './create-beside-painter';
import { createNeighbours } from './create-neighbours';
import type { PlacesOptions } from './create-places.type';
import { createRoomSides } from './create-room-sides';
import { createSleepers } from './create-sleepers';
import { drawCover } from './draw-cover';
import { handOverGround } from './hand-over-ground';
import { notePicture } from './note-picture';
import { pictureNow } from './picture-now';
import { MOST_AT_ONCE, ROOM_PLACES, SPECIAL_PLACES } from './places.constants';
import { tellLanding } from './tell-landing';
import { tellPlaceSources } from './tell-place-sources';
import type { Cover, FluidHost, Left, PictureNow } from './places.type';

const createPlaces = (options: PlacesOptions): FluidHost => {
  const { core, seconds, pictures, below, flags, flight } = options, sleepers = createSleepers(core, seconds), neighbours = createNeighbours({ ...options, sleepers }), sides = createRoomSides(core, sleepers);
  const drawBeside = createBesidePainter({ ...options, sleepers, neighbours, sides });
  const now: { isDark: boolean; isNew: boolean; left: Left | null; cover: Cover | null } = { isDark: true, isNew: false, left: null, cover: null };

  tellPlaceSources({ ...options, sleepers }, neighbours, flight);

  const keepCover = (picture: PictureNow): void => {
    if (now.cover === null) return;
    if (picture.isCovered && picture.place < ROOM_PLACES && areLandsReady([picture.place])) core.call('WasmFluidPlaceDrawn');
    if (picture.isCovered) return drawCover(core, picture, now.cover, flags());
    now.cover.sleeper.place = null;
    now.cover = null;
  };

  const prepare = (picture: PictureNow): boolean => {
    const covering = now.cover?.sleeper.place ?? null;
    if (picture.place < ROOM_PLACES) {
      below.rest();
      return neighbours.prepare(picture, covering);
    }
    pictures.rest();
    return below.step(picture) || sides.prepare(picture, covering);
  };

  const beforePicture = (): void => {
    const picture = pictureNow(core), isFirst = notePicture(core, picture, flight) || now.isDark || now.isNew;
    tellLanding(core, picture);
    keepCover(picture);
    if (picture.place < 0) {
      if (!now.isDark) core.call('WasmFluidUnderReady', 0);
      below.rest();
      now.isDark = true;
      return;
    }
    now.isDark = now.isNew = false;
    for (let most = isFirst && picture.shown === 0 ? MOST_AT_ONCE : 1; most > 0 && prepare(picture); most -= 1);
    drawBeside(picture);
  };

  const leaving = (place: number): void => {
    const picture = pictureNow(core), needed = place >= ROOM_PLACES ? sides.near() : neighbours.around(picture, 0);
    const sleeper = sleepers.copy(place, needed, picture.frame) ?? sleepers.copy(place, [], picture.frame);
    if (sleeper === null) return;
    if (sleeper.core.call('WasmFluidSleepHere', place) === 0) return void sleepers.release(place);
    now.left = { sleeper, from: picture.rect };
    if (place < SPECIAL_PLACES) handOverGround(core, sleeper);
  };

  const arrived = (place: number, x: number, y: number): void => {
    sleepers.release(place);
    now.cover = now.left !== null && pictureNow(core).isCovered ? { ...now.left, x, y } : null;
    if (place >= ROOM_PLACES && now.cover === null) sides.enter(now.left?.sleeper ?? null, x, y);
    else sides.leave();
    now.left = null;
    now.isNew = now.cover !== null;
  };

  const forget = (): void => {
    sides.leave();
    below.rest();
    pictures.clear();
    seconds.forEach((_, at) => sleepers.free(at));
    Object.assign(now, { isDark: true, isNew: false, left: null, cover: null });
  };

  return { leaving, arrived, beforePicture, forget, way: flight.way, choice: flight.choice };
};

export { createPlaces };
