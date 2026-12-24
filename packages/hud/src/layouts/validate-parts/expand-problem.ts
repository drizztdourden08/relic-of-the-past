/* @layer shared-hud @kind logic */
import { MAX_PART_DEPTH, MAX_PART_USES } from '../../engine/with-parts/with-parts.constants';
import { ISSUE } from '../issue-texts';
import { MAX_VALUES } from '../validate-size/validate-size.constants';
import { intoPart } from './into-part';
import { isPartUse } from './is-part-use';
import { placesIn } from './places-in';
import { settle } from './settle';
import { USE_ONLY } from './validate-parts.constants';
import type { HudIssue } from '../issue-texts';
import type { ExpandPass, PartUseRecord, Place } from './validate-parts.type';

const TOO_MANY: HudIssue = { path: 'layout.parts', message: ISSUE.partsTooBig(MAX_VALUES) };

const weigh = (place: Place, { budget }: ExpandPass): boolean => {
  budget.values -= 1;
  return budget.values < 0 || placesIn(settle(place)).some((inner) => weigh(inner, { parts: {}, budget }));
};

const nestingProblem = (
  place: Place, name: string, open: readonly string[], { budget }: ExpandPass,
): HudIssue | null => {
  const path = `${place.path}.element`;
  if (open.includes(name)) return { path, message: ISSUE.partsLoop([...open, name]) };
  if (open.length >= MAX_PART_DEPTH) return { path, message: ISSUE.partsTooDeep(MAX_PART_DEPTH) };
  budget.uses -= 1;
  return budget.uses < 0 ? { path, message: ISSUE.tooManyPartUses(MAX_PART_USES) } : null;
};

const useProblem = (place: Place, use: PartUseRecord, open: readonly string[], pass: ExpandPass): HudIssue | null => {
  const name = String(use.element.name);
  const problem = nestingProblem(place, name, open, pass);
  if (problem) return problem;
  if (weigh({ ...place, value: use.element.with }, pass)) return TOO_MANY;
  const own = Object.fromEntries(Object.entries(use).filter(([key]) => !USE_ONLY.has(key)));
  const node = intoPart(place, pass.parts);
  return expandProblem({ ...place, value: own }, open, pass) ?? (node && expandProblem(node, [...open, name], pass));
};

const expandProblem = (at: Place, open: readonly string[], pass: ExpandPass): HudIssue | null => {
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
