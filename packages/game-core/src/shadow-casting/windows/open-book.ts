/* @layer bridge-wasm @kind logic */
import { seedOf } from './seed-of';
import { LAST_WINDOW } from './windows.constants';
import type { WindowBook, WindowLight } from './windows.type';

const openBook = (): WindowBook => {
  const lights: WindowLight[] = [], numbers = new Map<string, number>();
  return {
    lights,
    numberOf: (key, light) => {
      const entry = `${key} ${light.color ?? ''} ${String(light.strength)}`, known = numbers.get(entry);
      if (known !== undefined) return known;
      if (lights.length >= LAST_WINDOW - 1) return lights.length;
      lights.push({ ...light, seed: seedOf(key) });
      numbers.set(entry, lights.length);
      return lights.length;
    },
  };
};

export { openBook };
