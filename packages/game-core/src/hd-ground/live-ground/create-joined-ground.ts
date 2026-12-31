/* @layer bridge-wasm @kind logic */
import { areaTilesNow, isLandLoading, landsAround, layersReady } from '../../fluid/place-tiles';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { SEEN_BESIDE, windowOver } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import type { CutSpot } from '../ground-cuts';
import type { JoinedGround } from '../joined-ground';
import { createGroundStore } from './create-ground-store';
import { BESIDE_WINDOW } from './live-ground.constants';
import type { GroundLook, JoinedGrounds } from './live-ground.type';
import { shownTiles } from './shown-tiles';

const createJoinedGround = (): JoinedGrounds => {
  const store = createGroundStore(), palettes = new Map<number, Uint16Array>(), now: { window: Rect | null; turn: number } = { window: null, turn: 0 };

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
    store.clear();
    palettes.clear();
    now.window = null;
  };

  return {
    isShown: () => now.window !== null,
    rest,
    prepare: ({ core, parts }: GroundLook) => {
      const beside = landsAround(SEEN_BESIDE.ground + BESIDE_WINDOW);
      store.take(parts);
      store.keep([core.area, ...beside]);
      step(core, beside);
    },
    follow: ({ core, colors, parts, left, top }: GroundLook) => {
      const beside = landsAround(SEEN_BESIDE.ground + BESIDE_WINDOW), wanted = [core.area, ...beside];
      layersReady.set('ground', (area) => store.places().some(({ key }) => key === area));
      store.take(parts);
      store.keep(wanted);
      const cut = step(core, beside);
      const seen: Rect = { left, top, right: left + core.mask.width, bottom: top + core.mask.height };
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
