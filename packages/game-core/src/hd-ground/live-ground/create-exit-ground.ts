/* @layer bridge-wasm @kind logic */
import { nextLands } from '../../next-land';
import { windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import type { GroundStore, JoinedGrounds } from './live-ground.type';
import { shownTiles } from './shown-tiles';

const createExitGround = (store: GroundStore, palettes: Map<number, Uint16Array>, state: { window: Rect | null }): JoinedGrounds['warmExit'] => {
  return ({ core, parts }) => {
    const [exit] = nextLands(core);
    if (!exit?.exitCenter || ![parts.hasGrass, parts.hasStone, parts.hasWalls].includes(true)) return undefined;
    const { area, home, exitCenter: [x, y] } = exit;
    store.take(parts);
    store.keep([area]);
    const cached = store.find(area);
    if (!cached) {
      if (store.isBuilding()) store.goOn();
      else {
        const tiles = shownTiles(exit.tiles());
        if (tiles) {
          palettes.set(area, tiles.cgram.slice());
          store.build({ key: area, isRoom: false, home, tiles });
        }
      }
      return undefined;
    }
    const palette = palettes.get(area);
    if (!palette) {
      const tiles = exit.tiles();
      if (tiles) palettes.set(area, tiles.cgram.slice());
      return undefined;
    }
    const { width, height } = core.mask;
    const left = Math.round(x - width / 2), top = Math.round(y - height / 2);
    const seen = { left, top, right: left + width, bottom: top + height };
    const window = state.window = windowOver(seen, 'ground', state.window);
    return { window, seen, parts: [{ ...cached.place, palette }] };
  };
};

export { createExitGround };
