/* @layer bridge-wasm @kind logic */
import { bareness } from './bareness';
import { isOpenAt } from './is-open-at';
import { COLOR_CHANNELS, GREEN_OVER_BLUE, LEAST_BARE, MOST_GROWN, PEBBLE_PX } from './puddles.constants';
import type { Cover, Land } from './puddles.type';

const colorAt = ({ colors }: Land['standing'], pixel: number): readonly [red: number, green: number, blue: number] => {
  const at = pixel * COLOR_CHANNELS;
  return [colors[at] ?? 0, colors[at + 1] ?? 0, colors[at + 2] ?? 0];
};

const holdsWater = (land: Land, x: number, y: number, cover: Cover): boolean => {
  if (!isOpenAt(land, x, y)) return false;
  const { standing } = land, pixel = y * standing.width + x, rise = standing.rise[pixel] ?? 0, [red, green, blue] = colorAt(standing, pixel);
  return cover === 'bare'
    ? rise <= PEBBLE_PX && blue <= red && bareness(standing, x, y) > LEAST_BARE
    : rise === 0 && green > blue * GREEN_OVER_BLUE && bareness(standing, x, y) < MOST_GROWN;
};

export { holdsWater };
