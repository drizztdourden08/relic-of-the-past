/* @layer bridge-wasm @kind logic */
import { bareness } from './bareness';
import { everyPixel } from './every-pixel';
import { isOpenAt } from './is-open-at';
import { SHOWN } from './puddles.constants';
import type { Land, Puddle } from './puddles.type';

const showsBareGround = (land: Land, puddle: Puddle): boolean => {
  const [left, top] = land.standing.home, count = { all: 0, bare: 0 };
  everyPixel(puddle, puddle.wide, (atX, atY) => {
    const x = atX - left, y = atY - top;
    const isOpen = isOpenAt(land, x, y) && isOpenAt(land, x, y - SHOWN.besidePx) && isOpenAt(land, x, y + SHOWN.besidePx);
    count.all += 1;
    if (isOpen && bareness(land.standing, x, y) > SHOWN.bare) count.bare += 1;
    return true;
  });
  return count.bare >= Math.min(SHOWN.pixels, count.all * SHOWN.share);
};

export { showsBareGround };
