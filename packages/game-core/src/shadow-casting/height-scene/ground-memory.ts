/* @layer bridge-wasm @kind logic */
import type { GroundLevel } from '../../shadow-casting-types';
import type { GroundBase } from './height-scene.type';

const known = new WeakMap<readonly GroundLevel[], GroundBase>();

const groundMemory = {
  find: (levels: readonly GroundLevel[], tiles: GroundBase['tiles']): GroundBase | null => {
    const before = known.get(levels);
    return before?.tiles.length === tiles.length && before.tiles.every((level, cell) => level === tiles[cell]) ? before : null;
  },
  keep: (levels: readonly GroundLevel[], base: GroundBase): GroundBase => {
    known.set(levels, base);
    return base;
  },
};

export { groundMemory };
