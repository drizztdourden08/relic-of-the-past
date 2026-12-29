/* @layer package @kind logic */
import { countClose } from '../found/count-close';
import { NEW_FIND_WATCH } from '../found/find-watch.constants';
import type { FindWatch } from '../found/find-watch.type';
import { nextFindWatch } from '../found/next-find-watch';
import type { FoundRules, RefereeSample, RefereeView } from './referee.type';

const createReferee = (rules: FoundRules): ((sample: RefereeSample) => RefereeView) => {
  const watches = new Map<string, FindWatch>();
  const done = new Set<string>();
  const needsSight = rules.found.range !== 'screen';

  return ({ hider, seekers, isWallBetween, at }) => {
    const found: string[] = [];
    for (const [name, seeker] of seekers) {
      if (done.has(name)) continue;
      const { watch, isFound } = nextFindWatch(watches.get(name) ?? NEW_FIND_WATCH, { rules, hider, seeker, at });
      watches.set(name, watch);
      if (!isFound || (needsSight && isWallBetween(seeker))) continue;
      done.add(name);
      found.push(name);
    }
    return { found, close: countClose(hider, [...seekers].filter(([name]) => !done.has(name)).map(([, spot]) => spot)) };
  };
};

export { createReferee };
