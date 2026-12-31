/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../fluid-now';
import { areaRect } from './area-rect';
import { copyPart } from './copy-part';
import { createNeighbours } from './create-neighbours';
import type { PlacesOptions } from './create-places.type';
import { createSleepers } from './create-sleepers';
import { placeSources } from '../place-tiles';
import { handOverGround } from './hand-over-ground';
import { layUnder } from './lay-under';
import { liveSource } from './live-source';
import { overlap } from './overlap';
import { paintSleeper } from './paint-sleeper';
import { pictureNow } from './picture-now';
import { MOST_AT_ONCE, PIXEL, ROOM_PLACES } from './places.constants';
import type { Cover, FluidHost, PictureNow, Sleeper } from './places.type';

const createPlaces = (options: PlacesOptions): FluidHost => {
  const { core, seconds, pictures, flags } = options, sleepers = createSleepers(core, seconds), neighbours = createNeighbours({ ...options, sleepers });
  const now: { isDark: boolean; isNew: boolean; left: Sleeper | null; cover: Cover | null } = { isDark: true, isNew: false, left: null, cover: null };

  placeSources.live = (area) => sleepers.at(area)?.core ?? null;
  placeSources.isOpen = options.isOpen;
  placeSources.view = () => {
    const { x, y, width, height } = pictureNow(core).rect;
    return { left: x, top: y, right: x + width, bottom: y + height };
  };
  placeSources.around = (by) => neighbours.around(pictureNow(core), by);

  const drawCover = (picture: PictureNow, { sleeper, x, y }: Cover): void => {
    const { rect } = picture;
    if (!picture.isCovered) {
      sleeper.place = null;
      now.cover = null;
      return;
    }
    paintSleeper(sleeper, picture, { x, y, flags: flags() });
    const toAt = core.call('WasmFluidCover', rect.width, rect.height);
    copyPart({ from: liveSource(sleeper.core, sleeper.pixels, rect).pixels, fromRect: rect, to: core.bytes(), toAt, toRect: rect, part: rect, unit: PIXEL });
  };

  const draw = (place: number, picture: PictureNow, { under, isLit }: { under: number; isLit: boolean }): void => {
    const { rect } = picture, part = overlap(rect, areaRect(place)), sleeper = sleepers.at(place);
    if (part === null) return;
    if (sleeper) paintSleeper(sleeper, picture, { x: 0, y: 0, flags: flags() });
    const source = sleeper ? liveSource(sleeper.core, sleeper.pixels, rect) : pictures.of(place);
    if (source) layUnder({ core, source, picture: rect, part, under, isLit });
  };

  const drawBeside = (picture: PictureNow): void => {
    const { width, height } = picture.rect, beside = neighbours.around(picture, 0);
    const under = core.call('WasmFluidUnder', width, height), isLit = core.call('WasmFluidLightBegin', width, height) !== 0;
    core.bytes().fill(0, under, under + width * height * PIXEL);
    for (const place of beside) draw(place, picture, { under, isLit });
    core.call('WasmFluidUnderReady', 1);
    if (picture.place < ROOM_PLACES) fluidNow.lands = [picture.place, ...beside];
  };

  const beforePicture = (): void => {
    const picture = pictureNow(core), isFirst = now.isDark || now.isNew;
    fluidNow.parts = picture.parts;
    fluidNow.lands = [];
    if (now.cover !== null) drawCover(picture, now.cover);
    if (picture.place < 0) {
      if (!now.isDark) core.call('WasmFluidUnderReady', 0);
      now.isDark = true;
      return;
    }
    now.isDark = now.isNew = false;
    for (let most = isFirst ? MOST_AT_ONCE : 1; most > 0 && neighbours.prepare(picture, now.cover?.sleeper.place ?? null); most -= 1);
    drawBeside(picture);
  };

  const leaving = (place: number): void => {
    const picture = pictureNow(core), sleeper = sleepers.copy(place, neighbours.around(picture, 0), picture.frame);
    if (sleeper === null) return;
    if (sleeper.core.call('WasmFluidSleepHere', place) === 0) return void sleepers.release(place);
    now.left = sleeper;
    if (place < ROOM_PLACES) handOverGround(core, sleeper);
  };

  const arrived = (place: number, x: number, y: number): void => {
    sleepers.release(place);
    now.cover = now.left !== null && (x !== 0 || y !== 0) ? { sleeper: now.left, x, y } : null;
    neighbours.roomBefore(place >= ROOM_PLACES && now.cover === null ? now.left?.place ?? null : null);
    now.left = null;
    now.isNew = now.cover !== null;
  };

  return { leaving, arrived, beforePicture };
};

export { createPlaces };
