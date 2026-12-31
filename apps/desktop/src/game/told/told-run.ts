/* @layer renderer-lib @kind logic */
import type { RunContext, ToldKind } from '@rotp/game-data';
import type { TrackerTells } from '@rotp/randomizer';
import { hidesItems } from './hides-items';
import { itemsHidden } from './items-hidden';
import type { RunFacts } from './told.type';

const keptOf = <T>(byCheck: ReadonlyMap<string, T> | undefined, isKept: (id: string) => boolean): ReadonlyMap<string, T> =>
  new Map([...(byCheck ?? [])].filter(([id]) => isKept(id)));

const kindsTold = (tells: TrackerTells, { opened, named, told, kinds }: RunFacts): ReadonlyMap<string, ToldKind> => {
  const byName = tells === 'kinds' ? keptOf(kinds, (id) => named.has(id)) : new Map<string, ToldKind>();
  return keptOf(new Map([...told, ...byName]), (id) => !opened.has(id) && (tells === 'kinds' || !named.has(id)));
};

const toldRun = (run: RunContext, tells: TrackerTells, facts: RunFacts): RunContext => {
  if (tells === 'everything') return run;
  if (hidesItems(tells)) return itemsHidden(run, tells);
  const { opened, named, looks } = facts;
  const isShown = (id: string): boolean => opened.has(id) || (tells === 'revealed' && named.has(id));
  const worn = keptOf(looks, (id) => !opened.has(id) && isShown(id));
  const isReal = (id: string): boolean => isShown(id) && !worn.has(id);
  return {
    ...run,
    hidesClosed: true,
    placedItems: new Map([...keptOf(run.placedItems, isReal), ...worn]),
    foreignItems: keptOf(run.foreignItems, isReal),
    itemPictures: keptOf(run.itemPictures, isReal),
    spheres: keptOf(run.spheres, (id) => opened.has(id)),
    itemKinds: kindsTold(tells, facts),
  };
};

export { toldRun };
