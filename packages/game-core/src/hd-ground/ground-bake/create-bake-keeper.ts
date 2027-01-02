/* @layer bridge-wasm @kind logic */
import { bakeInSteps } from './bake-in-steps';
import { bakePatch } from './bake-patch';
import { dropBake } from './drop-bake';
import { KEPT_BAKES, UNSEEN_ROUNDS } from './ground-bake.constants';
import type { BakeKeeper, GroundPasses, GroundPlace, KeptBake } from './ground-bake.type';
import { openBake } from './open-bake';

const createBakeKeeper = (gl: WebGL2RenderingContext, passes: GroundPasses): BakeKeeper => {
  const kept = new Map<number, KeptBake>(), coming = new Map<number, KeptBake>();

  const drop = (list: Map<number, KeptBake>, key: number): void => {
    const old = list.get(key);
    if (old) dropBake(gl, old.bake);
    list.delete(key);
  };

  const begin = ({ key, home, ground, version }: GroundPlace): KeptBake => {
    const bake = openBake(gl, ground), work = { ground, version, bake, goOn: bakeInSteps({ gl, passes, bake, home }) };
    drop(coming, key);
    coming.set(key, work);
    return work;
  };

  const finish = (key: number, work: KeptBake): void => {
    coming.delete(key);
    drop(kept, key);
    kept.set(key, { ...work, goOn: null });
  };

  const patch = (own: KeptBake, { ground, version, changed, home }: GroundPlace): boolean => {
    if (own.ground !== ground || own.version + 1 !== version || !changed) return false;
    bakePatch({ gl, passes, bake: own.bake, home }, ground, changed);
    own.version = version;
    return true;
  };

  const isFor = (work: KeptBake | undefined, { ground, version }: GroundPlace): boolean => work?.ground === ground && work.version === version;

  const follow = (place: GroundPlace): boolean => {
    const { key } = place, own = kept.get(key), known = coming.get(key);
    if (isFor(own, place) || (own && patch(own, place))) return false;
    const work = known && isFor(known, place) ? known : begin(place);
    if (work.goOn?.()) finish(key, work);
    return true;
  };

  const forget = (places: readonly GroundPlace[]): void => {
    const wanted = new Set(places.map(({ key }) => key));
    for (const key of coming.keys()) if (!wanted.has(key)) drop(coming, key);
    for (const key of kept.keys()) if (kept.size > KEPT_BAKES && !wanted.has(key)) drop(kept, key);
  };

  return {
    prepare: (places, isUnseen) => {
      let round = 0;
      while (places.some(follow) && round < (isUnseen ? UNSEEN_ROUNDS : 1) - 1) round += 1;
      forget(places);
    },
    shown: ({ key }) => kept.get(key) ?? null,
    dispose: () => {
      for (const list of [kept, coming]) for (const key of [...list.keys()]) drop(list, key);
      for (const pass of Object.values(passes)) pass.dispose();
    },
  };
};

export { createBakeKeeper };
