/* @layer package @kind constants */
import { drawOne } from '../seed/draw-one';
import type { NextHider } from '../rules/hide-rules.type';
import type { HiderChoice, HiderView } from './hider-choice.type';

const drawn = ({ candidates, seed, number, last }: HiderView): string | null => {
  const others = candidates.filter((id) => id !== last);
  return drawOne(others.length > 0 ? others : candidates, seed, `hider:${number}`);
};

const afterLast = ({ candidates, order, last }: HiderView): string | null => {
  const from = order.indexOf(last ?? '') + 1;
  return [...order.slice(from), ...order.slice(0, from)].find((id) => candidates.includes(id)) ?? null;
};

const HIDER_CHOICES: Readonly<Record<NextHider, HiderChoice>> = {
  'same': (view) => (view.everybody.includes(view.last ?? '') ? view.last : drawn(view)),
  'random-order': afterLast,
  'last-finder': (view) => [...view.foundLast].reverse().find((id) => view.candidates.includes(id)) ?? drawn(view),
};

export { HIDER_CHOICES };
