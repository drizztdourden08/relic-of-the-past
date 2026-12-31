/* @layer bridge-wasm @kind logic */
import type { FrameMask } from '../../shadow-casting/renderer';
import { FIRST_SPRITE_INK, INKS_PER_ROW, LARGE_TRAP, OWNER, OWNER_BYTES, PLATE_INKS } from './ground-blades.constants';
import type { FoundTraps, Point, Trap } from './ground-blades.type';

const createOwnerMend = (): ((frame: { mask: FrameMask; entries: Uint8Array; view: Point }, scene: FoundTraps) => void) => {
  let marked: { place: number; owner: number }[] = [];
  return ({ mask: { data, width, height }, entries, view }, { traps, bursts }) => {
    for (const { place, owner } of marked) if (data[place] === OWNER.asDrawn) data[place] = owner;
    marked = [];
    const placeOf = (x: number, y: number): number => (x < 0 || y < 0 || x >= width || y >= height ? -1 : (y * width + x) * OWNER_BYTES);
    const liftPlate = ({ number, size, at }: Trap): void => {
      for (let pixel = 0; pixel < size * size; pixel += 1) {
        const place = placeOf(at[0] - view[0] + (pixel % size), at[1] - view[1] + Math.floor(pixel / size)), ink = entries[place] ?? 0;
        if (place < 0 || data[place] !== OWNER.sprite || data[place + 1] !== number) continue;
        if (ink >= FIRST_SPRITE_INK && PLATE_INKS.has(ink % INKS_PER_ROW)) data.set([OWNER.ground, 0], place);
      }
    };
    for (const trap of traps) if (trap.size < LARGE_TRAP) liftPlate(trap);
    for (const { x, y } of bursts.flatMap(({ dots }) => dots)) {
      const place = placeOf(x - view[0], y - view[1]), owner = data[place] ?? OWNER.asDrawn;
      if (place < 0 || owner === OWNER.asDrawn) continue;
      marked.push({ place, owner });
      data[place] = OWNER.asDrawn;
    }
  };
};

export { createOwnerMend };
