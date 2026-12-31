/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../fluid-now';
import { areaRect } from './area-rect';
import { copyPart } from './copy-part';
import { createNeighbours } from './create-neighbours';
import type { PlacesOptions } from './create-places.type';
import { createRoomSides } from './create-room-sides';
import { createSleepers } from './create-sleepers';
import { placeSources } from '../place-tiles';
import { handOverClimb } from './hand-over-climb';
import { handOverGround } from './hand-over-ground';
import { layUnder } from './lay-under';
import { lendUnder } from './lend-under';
import { liveSource } from './live-source';
import { notePicture } from './note-picture';
import { overlap } from './overlap';
import { paintSleeper } from './paint-sleeper';
import { pictureNow } from './picture-now';
import { MOST_AT_ONCE, PIXEL, ROOM_PLACES } from './places.constants';
import { raised } from './raised';
import type { Cover, FluidHost, Frame, Left, PictureNow } from './places.type';

const createPlaces = (options: PlacesOptions): FluidHost => {
  const { core, seconds, pictures, below, flags, flight } = options, sleepers = createSleepers(core, seconds), neighbours = createNeighbours({ ...options, sleepers }), sides = createRoomSides(core, sleepers);
  const now: { isDark: boolean; isNew: boolean; left: Left | null; cover: Cover | null } = { isDark: true, isNew: false, left: null, cover: null };

  placeSources.live = (area) => sleepers.at(area)?.core ?? null;
  placeSources.isOpen = options.isOpen;
  placeSources.view = () => {
    const { x, y, width, height } = pictureNow(core).rect;
    return { left: x, top: y, right: x + width, bottom: y + height };
  };
  placeSources.ahead = () => flight.lands();
  placeSources.around = (by) => neighbours.around(pictureNow(core), by);

  const drawCover = (picture: PictureNow, cover: Cover): void => {
    const { rect } = picture, { sleeper, x, y } = cover;
    if (!picture.isCovered) {
      sleeper.place = null;
      now.cover = null;
      return;
    }
    handOverClimb(core, sleeper.core);
    lendUnder(core, cover, rect);
    paintSleeper(sleeper, picture, { x, y, flags: flags() });
    const toAt = core.call('WasmFluidCover', rect.width, rect.height);
    copyPart({ from: liveSource(sleeper.core, sleeper.pixels, rect).pixels, fromRect: rect, to: core.bytes(), toAt, toRect: rect, part: rect, unit: PIXEL });
  };

  const drawLand = (place: number, picture: PictureNow, frame: Frame): void => {
    const { rect } = picture, part = overlap(rect, raised(areaRect(place))), sleeper = picture.shown > 0 ? undefined : sleepers.at(place);
    if (part === null) return;
    if (sleeper) paintSleeper(sleeper, picture, { x: 0, y: 0, flags: flags() });
    const source = sleeper ? liveSource(sleeper.core, sleeper.pixels, rect) : pictures.of(place);
    if (source) layUnder({ core, source, picture: rect, part, ...frame });
  };

  const drawRooms = (picture: PictureNow, frame: Frame): void => sides.shown().forEach(({ sleeper, x, y, part: shown }) => {
    const part = overlap(picture.rect, raised(shown));
    if (part === null) return;
    paintSleeper(sleeper, picture, { x, y, flags: flags() });
    layUnder({ core, source: liveSource(sleeper.core, sleeper.pixels, picture.rect), picture: picture.rect, part, ...frame });
  });

  const drawBeside = (picture: PictureNow): void => {
    const { width, height } = picture.rect, under = core.call('WasmFluidUnder', width, height), isLit = core.call('WasmFluidLightBegin', width, height) !== 0;
    core.bytes().fill(0, under, under + width * height * PIXEL);
    if (picture.place >= ROOM_PLACES) drawRooms(picture, { under, isLit });
    else {
      const beside = neighbours.around(picture, 0);
      for (const place of beside) drawLand(place, picture, { under, isLit });
      fluidNow.lands = [picture.place, ...beside];
    }
    core.call('WasmFluidUnderReady', 1);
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
    const picture = pictureNow(core), isFirst = notePicture(picture, flight) || now.isDark || now.isNew;
    if (now.cover !== null) drawCover(picture, now.cover);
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
    const picture = pictureNow(core), needed = place >= ROOM_PLACES ? sides.held() : neighbours.around(picture, 0);
    const sleeper = sleepers.copy(place, needed, picture.frame);
    if (sleeper === null) return;
    if (sleeper.core.call('WasmFluidSleepHere', place) === 0) return void sleepers.release(place);
    now.left = { sleeper, from: picture.rect };
    if (place < ROOM_PLACES) handOverGround(core, sleeper);
  };

  const arrived = (place: number, x: number, y: number): void => {
    sleepers.release(place);
    now.cover = now.left !== null && pictureNow(core).isCovered ? { ...now.left, x, y } : null;
    if (place >= ROOM_PLACES && now.cover === null) sides.enter(now.left?.sleeper ?? null, x, y);
    else sides.leave();
    now.left = null;
    now.isNew = now.cover !== null;
  };

  return { leaving, arrived, beforePicture, way: flight.way, choice: flight.choice };
};

export { createPlaces };
