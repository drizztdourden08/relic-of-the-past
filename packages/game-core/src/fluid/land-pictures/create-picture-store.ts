/* @layer bridge-wasm @kind logic */
import type { PictureStore } from './create-picture-store.type';
import type { LandPicture } from './land-pictures.type';
import type { PictureRooms } from './picture-rooms.type';
import { screensOf } from './screens-of';

const createPictureStore = (rooms: PictureRooms, mostScreens: number): PictureStore => {
  const known = new Map<number, LandPicture>(), now = { uses: 0 };

  const giveUp = ({ area, room }: LandPicture): void => {
    known.delete(area);
    rooms.give(room);
  };

  const giveUpOld = (wanted: readonly number[]): void => {
    const byAge = [...known.values()].sort((a, b) => a.usedAt - b.usedAt);
    for (const picture of byAge) {
      if (screensOf([...known.keys()]) <= mostScreens) return;
      if (!wanted.includes(picture.area)) giveUp(picture);
    }
  };

  return {
    has: (area) => known.has(area),
    tilesOf: (area) => known.get(area)?.tiles ?? null,
    use: (area) => {
      const picture = known.get(area);
      if (picture) picture.usedAt = now.uses += 1;
      return picture;
    },
    keep: (picture, wanted) => {
      now.uses += 1;
      known.set(picture.area, { ...picture, usedAt: now.uses });
      giveUpOld(wanted);
    },
    clear: () => { [...known.values()].forEach(giveUp); },
  };
};

export { createPictureStore };
