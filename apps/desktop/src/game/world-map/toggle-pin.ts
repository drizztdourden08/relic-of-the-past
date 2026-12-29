/* @layer renderer-lib @kind logic */
import type { WorldMapPin } from '@rotp/features';
import { MOST_PINS, PIN_PARTS } from './world-page.constants';

const tidy = (value: number): number => Math.round(value * PIN_PARTS) / PIN_PARTS;

const togglePin = (pins: readonly WorldMapPin[], { side, x, y }: WorldMapPin, reach: number): WorldMapPin[] => {
  const others = pins.filter((pin) => pin.side !== side || Math.hypot(pin.x - x, pin.y - y) > reach);
  return others.length < pins.length ? others : [...pins, { side, x: tidy(x), y: tidy(y) }].slice(-MOST_PINS);
};

export { togglePin };
