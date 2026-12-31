/* @layer bridge-wasm @kind logic */
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { createLeafBodies } from '../leaf-bodies';
import type { SeasonLand } from '../season-land';
import { createStir } from '../season-movers';
import { LEAF_COST, STEP_MS } from './live-season.constants';
import type { LeafLook, LiveLeaves, OwnPatch } from './live-season.type';

const createLiveLeaves = (): LiveLeaves => {
  const now: { patches: readonly OwnPatch[]; time: number; kept: number } = { patches: [], time: -1, kept: 1 }, stir = createStir();

  const knownPatch = ({ area, leaves }: SeasonLand, isSpring: boolean): OwnPatch | null => {
    const known = now.patches.find((patch) => patch.area === area && patch.isSpring === isSpring);
    if (!known || !leaves) return null;
    if (known.land === leaves) return known;
    known.bodies.settleOn(leaves);
    return { ...known, land: leaves };
  };

  const newPatch = (lands: readonly SeasonLand[], known: readonly OwnPatch[], isSpring: boolean): OwnPatch[] => {
    const land = lands.find(({ area, leaves }) => leaves && !known.some((patch) => patch.area === area));
    if (!land?.leaves) return [];
    const home = areaHome(land.area);
    return [{ area: land.area, isSpring, home, land: land.leaves, bodies: createLeafBodies(land.leaves, home, isSpring) }];
  };

  const ticksSince = (time: number): number => {
    const passed = now.time < 0 ? STEP_MS : time - now.time, ticks = Math.min(LEAF_COST.mostTicks, Math.floor(passed / STEP_MS + LEAF_COST.slack));
    const isBehind = now.time < 0 || passed > STEP_MS * LEAF_COST.mostTicks;
    if (ticks > 0) now.time = isBehind ? time : now.time + ticks * STEP_MS;
    return ticks;
  };

  const run = (patches: readonly OwnPatch[], { core, left, top, share, isSpring }: LeafLook, ticks: number): void => {
    const { width, height } = core.mask, air = stir({ casts: core.casts, left, top, ticks }), start = performance.now();
    for (const { bodies, home } of patches) {
      const x = left - home[0], y = top - home[1];
      for (let tick = 0; tick < ticks; tick += 1) {
        bodies.step({ stir: tick === 0 ? air : { ...air, bangs: [] }, seen: [x, y, x + width, y + height], share, isSpring, kept: now.kept });
      }
    }
    const isDear = (performance.now() - start) / ticks > LEAF_COST.mostMs;
    now.kept = Math.min(1, Math.max(LEAF_COST.fewest, now.kept * (isDear ? LEAF_COST.less : LEAF_COST.more)));
  };

  return {
    rest: () => {
      now.patches = [];
      now.time = -1;
    },
    follow: (look) => {
      const { lands, shown, isSpring, isPlaying, time } = look, known = lands.flatMap((land) => knownPatch(land, isSpring) ?? []);
      now.patches = [...known, ...newPatch(lands, known, isSpring)];
      const patches = now.patches.filter(({ area }) => shown.some((land) => land.area === area)), ticks = ticksSince(time);
      if (ticks > 0 && isPlaying) run(patches, look, ticks);
      return { patches, kept: now.kept };
    },
  };
};

export { createLiveLeaves };
