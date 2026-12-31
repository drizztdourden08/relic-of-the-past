/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../fluid-now';
import type { RoomBeside } from '../room-beside.type';
import { shareForLayers } from '../share-for-layers';
import { areaRect } from './area-rect';
import type { BesideParts, BesidePainter } from './create-beside-painter.type';
import { layUnder } from './lay-under';
import { liveSource } from './live-source';
import { overlap } from './overlap';
import { paintSleeper } from './paint-sleeper';
import { NOTHING, PIXEL, ROOM_PLACES } from './places.constants';
import type { Frame, PictureNow, Rect } from './places.type';
import { raised } from './raised';
import type { BesideRoom } from './room-sides.type';

const createBesidePainter = ({ core, pictures, flags, sleepers, neighbours, sides }: BesideParts): BesidePainter => {
  const drawLand = (place: number, picture: PictureNow, frame: Frame): void => {
    const { rect } = picture, part = overlap(rect, raised(areaRect(place))), sleeper = picture.shown > 0 ? undefined : sleepers.at(place);
    if (part === null) return;
    if (sleeper) paintSleeper(sleeper, picture, { x: 0, y: 0, flags: flags() });
    const source = sleeper ? liveSource(sleeper.core, sleeper.pixels, rect) : pictures.of(place);
    if (source) layUnder({ core, source, picture: rect, part, ...frame });
  };

  const drawRooms = (picture: PictureNow, frame: Frame): void => {
    const inView = sides.shown().flatMap((room) => {
      const cut = overlap(picture.rect, raised(room.part));
      return cut === null ? [] : [{ ...room, cut }];
    });
    const besideOf = ({ place, sleeper, x, y }: BesideRoom, part: Rect, share: number): RoomBeside => ({ room: place - ROOM_PLACES, core: sleeper.core, shift: [x, y], part, share });
    fluidNow.rooms = [...inView.map((room) => besideOf(room, room.part, shareForLayers(room.share))), ...sides.covered().map((room) => besideOf(room, NOTHING, 0))];
    for (const { sleeper, x, y, cut } of inView) {
      paintSleeper(sleeper, picture, { x, y, flags: flags() });
      layUnder({ core, source: liveSource(sleeper.core, sleeper.pixels, picture.rect), picture: picture.rect, part: cut, ...frame });
    }
  };

  return (picture) => {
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
};

export { createBesidePainter };
