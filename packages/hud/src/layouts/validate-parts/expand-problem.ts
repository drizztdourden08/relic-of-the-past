/* @layer shared-hud @kind logic */
import { MAX_PART_DEPTH, MAX_PART_USES } from '../../engine/with-parts/with-parts.constants';
import { MAX_VALUES } from '../validate-size/validate-size.constants';
import { intoPart } from './into-part';
import { isPartUse } from './is-part-use';
import { placesIn } from './places-in';
import { settle } from './settle';
import { USE_ONLY } from './validate-parts.constants';
import type { ExpandPass, PartUseRecord, Place } from './validate-parts.type';

const TOO_MANY = `layout.parts: written out, the parts hold more than ${MAX_VALUES} values`;

const weigh = (place: Place, { budget }: ExpandPass): boolean => {
  budget.values -= 1;
  return budget.values < 0 || placesIn(settle(place)).some((inner) => weigh(inner, { parts: {}, budget }));
};

const nestingProblem = ({ path }: Place, name: string, open: readonly string[], { budget }: ExpandPass): string | null => {
  if (open.includes(name)) return `${path}.element: the parts use each other in a loop: ${[...open, name].join(' > ')}`;
  if (open.length >= MAX_PART_DEPTH) return `${path}.element: parts inside parts go more than ${MAX_PART_DEPTH} deep`;
  budget.uses -= 1;
  return budget.uses < 0 ? `${path}.element: parts are used more than ${MAX_PART_USES} times` : null;
};

const useProblem = (place: Place, use: PartUseRecord, open: readonly string[], pass: ExpandPass): string | null => {
  const name = String(use.element.name);
  const problem = nestingProblem(place, name, open, pass);
  if (problem) return problem;
  if (weigh({ ...place, value: use.element.with }, pass)) return TOO_MANY;
  const own = Object.fromEntries(Object.entries(use).filter(([key]) => !USE_ONLY.has(key)));
  const node = intoPart(place, pass.parts);
  return expandProblem({ ...place, value: own }, open, pass) ?? (node && expandProblem(node, [...open, name], pass));
};

const expandProblem = (at: Place, open: readonly string[], pass: ExpandPass): string | null => {
  const place = settle(at);
  pass.budget.values -= 1;
  if (pass.budget.values < 0) return TOO_MANY;
  if (isPartUse(place.value)) return useProblem(place, place.value, open, pass);
  for (const inner of placesIn(place)) {
    const problem = expandProblem(inner, open, pass);
    if (problem) return problem;
  }
  return null;
};

export { expandProblem };
