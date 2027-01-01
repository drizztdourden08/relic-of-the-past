/* @layer bridge-wasm @kind logic */
import { areaTilesNow, isLandLoading, isPreparing, landsAround, layersReady, placeSources } from '../../fluid/place-tiles';
import { BASE_VIEW } from '../../fluid/flight/create-flight.constants';
import { grownView } from '../../fluid/flight/grown-view';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { SEEN_BESIDE, windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { CutSpot } from '../ground-cuts';
import type { JoinedGround } from '../joined-ground';
import { createExitGround } from './create-exit-ground';
import type { GroundStore } from './live-ground.type';
import { BESIDE_WINDOW } from './live-ground.constants';
import type { GroundLook, JoinedGrounds } from './live-ground.type';
import { shownTiles } from './shown-tiles';

const preparingView = (seen: Rect): Rect => {
  const { left, top, right, bottom } = placeSources.view() ?? seen;
  const { cols, rows } = grownView({ width: right - left, height: bottom - top });
  const width = BASE_VIEW.width + 2 * cols, height = BASE_VIEW.height + 2 * rows;
  const x = Math.round((left + right - width) / 2), y = Math.round((top + bottom - height) / 2);
  return { left: x, top: y, right: x + width, bottom: y + height };
};

const createJoinedGround = (store: GroundStore): JoinedGrounds => {
  const palettes = new Map<number, Uint16Array>(), now: { window: Rect | null; turn: number } = { window: null, turn: 0 };

  const look = (core: CoreLightFrame, area: number): readonly CutSpot[] => {
    const known = store.find(area);
    const tiles = shownTiles(areaTilesNow(core, area, known !== undefined));
    if (!tiles) return [];
    palettes.set(area, tiles.cgram.slice());
    const land = { key: area, isRoom: false, home: areaHome(area), tiles };
    if (known) return store.compare(known, land);
    store.build(land);
    return [];
  };

  const step = (core: CoreLightFrame, beside: readonly number[]): readonly CutSpot[] => {
    if (store.isBuilding()) {
      store.goOn();
      return [];
    }
    if (isLandLoading(core)) return [];
    const cut = look(core, core.area);
    if (store.isBuilding() || beside.length === 0) return cut;
    now.turn += 1;
    const next = beside.find((area) => !store.find(area)) ?? beside[now.turn % beside.length];
    if (next !== undefined) look(core, next);
    return cut;
  };

  const rest = (): void => {
    layersReady.delete('ground');
    palettes.clear();
    now.window = null;
  };

  return {
    warmExit: createExitGround(store, palettes, now),
    isShown: () => now.window !== null,
    rest,
    follow: ({ core, colors, parts, left, top }: GroundLook) => {
      const beside = landsAround(SEEN_BESIDE.ground + BESIDE_WINDOW), wanted = [core.area, ...beside];
      const preparing = isPreparing();
      if (!preparing) layersReady.set('ground', (area) => store.find(area) !== undefined);
      store.take(parts);
      store.keep(wanted);
      const cut = step(core, beside);
      const view = { left, top, right: left + core.mask.width, bottom: top + core.mask.height }, seen = preparing ? preparingView(view) : view;
      now.window = windowOver(seen, 'ground', now.window);
      const window = now.window, joined: JoinedGround = {
        window, seen,
        parts: store.places().flatMap((place) => {
          const palette = place.key === core.area ? colors.palette : palettes.get(place.key);
          return palette && wanted.includes(place.key) ? [{ ...place, palette }] : [];
        }),
      };
      return { joined, cut, home: areaHome(core.area) };
    },
  };
};

export { createJoinedGround };
