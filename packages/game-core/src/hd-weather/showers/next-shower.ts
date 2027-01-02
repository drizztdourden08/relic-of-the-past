/* @layer bridge-wasm @kind logic */
import { boltOf } from './bolt-of';
import { landShare } from './land-share';
import { FULL_CHANGE_MS, NO_SKY } from './showers.constants';
import type { ShowerScene, ShowerState, ShowerStep, Sky } from './showers.type';
import { showersNear } from './showers-near';
import { skyOf } from './sky-of';

const skyNames = ['gloom', 'rain', 'wet', 'pools'] as const;

const mapSky = (valueOf: (name: keyof Sky) => number): Sky => {
  const [gloom = 0, rain = 0, wet = 0, pools = 0] = skyNames.map(valueOf);
  return { gloom, rain, wet, pools };
};

const nextShower = (before: ShowerState, scene: ShowerScene, { now, passed, chance, gapMs }: ShowerStep): ShowerState => {
  const step = before.isKnown ? passed / FULL_CHANGE_MS : 1, showers = showersNear({ now, chance, gapMs });
  const wanted = showers.reduce((most, shower) => {
    const sky = skyOf(shower, now), land = landShare(scene, shower.number);
    return mapSky((name) => Math.max(most[name], sky[name] * land[name]));
  }, NO_SKY);
  const bolt = wanted.gloom > 0 ? showers.map((shower) => boltOf(shower, now)).find((found) => found !== null) : null;
  return {
    ...mapSky((name) => before[name] + Math.max(-step, Math.min(step, wanted[name] - before[name]))),
    bolt: bolt ?? null, isKnown: true,
  };
};

export { nextShower };
