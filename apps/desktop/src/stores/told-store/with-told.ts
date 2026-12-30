/* @layer renderer-stores @kind logic */
import type { ToldFacts } from './told-store.type';

const newIn = <T>(known: Readonly<Record<string, T>>, told: Readonly<Record<string, T>> = {}): Record<string, T> =>
  Object.fromEntries(Object.entries(told).filter(([id]) => known[id] === undefined));

const withTold = (facts: ToldFacts, told: Partial<ToldFacts>): ToldFacts => {
  const known = new Set(facts.named);
  const named = [...new Set(told.named)].filter((id) => !known.has(id));
  const kinds = newIn(facts.kinds, told.kinds);
  const looks = newIn(facts.looks, told.looks);
  const isFinished = facts.isFinished || told.isFinished === true;
  const isKnown = named.length + Object.keys(kinds).length + Object.keys(looks).length === 0 && isFinished === facts.isFinished;
  if (isKnown) return facts;
  return {
    named: [...facts.named, ...named], kinds: { ...facts.kinds, ...kinds }, looks: { ...facts.looks, ...looks }, isFinished,
  };
};

export { withTold };
