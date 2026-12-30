/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { readCoreLight } from '../../shadow-casting/core-frame';
import { crownsInSteps } from './crowns-in-steps';
import { grow } from './grow';
import { standingInSteps } from './standing-in-steps';
import type { Crowns, Growing, Standing, Woods } from './woods.type';

const nothingYet = <T>(): Growing<T> => ({ area: -1, next: null, found: null, sinceLook: 0 });

const createWoods = (): Woods => {
  const standing = nothingYet<Standing>(), crowns = nothingYet<Crowns>();
  const now: { project: ShadowCastingProject | null; standingTime: number; crownsTime: number } = { project: null, standingTime: -1, crownsTime: -1 };
  const tilesNow = () => readCoreLight()?.tiles() ?? null;
  return {
    setProject: (project) => { now.project = project; },
    standing: (area, time) => {
      if (time === now.standingTime) return standing.found;
      now.standingTime = time;
      return grow(standing, area, () => {
        const tiles = tilesNow();
        return tiles && standingInSteps(tiles, area);
      });
    },
    crowns: (area, time) => {
      if (time === now.crownsTime) return crowns.found;
      now.crownsTime = time;
      return grow(crowns, area, () => {
        const tiles = now.project ? tilesNow() : null;
        return tiles && now.project && crownsInSteps(now.project, tiles, area);
      });
    },
  };
};

export { createWoods };
