/* @layer shared-hud @kind logic */
import { placeParts } from '../../engine/with-parts/place-parts';
import { MAX_PART_USES } from '../../engine/with-parts/with-parts.constants';
import { isRecord } from '../validate-box';
import { MAX_VALUES } from '../validate-size/validate-size.constants';
import { checkElementDefaults } from './check-element-defaults';
import { checkIds } from './check-ids';
import { checkPartTable } from './check-part-table';
import { checkUse } from './check-use';
import { expandProblem } from './expand-problem';
import { isPartUse } from './is-part-use';
import { toSource } from './to-source';
import { ROOT_KEYS } from './validate-parts.constants';
import { valuesIn } from './values-in';
import type { Issues } from '../validate-box';
import type { PartTable, PartsReading, UseSite, Visit } from './validate-parts.type';

const checkUses = (visits: readonly Visit[], site: Omit<UseSite, 'path'>): void => visits.forEach(({ value, path }) => {
  if (isPartUse(value)) checkUse(value, { ...site, path });
});

const checkNesting = (layout: Record<string, unknown>, parts: PartTable, issues: Issues): void => {
  const values = { parts: MAX_VALUES, roots: MAX_VALUES };
  for (const [name, { node }] of Object.entries(parts)) {
    const budget = { uses: MAX_PART_USES, values: values.parts };
    const visit = { value: node, path: `layout.parts.${name}.node`, scope: null };
    const problem = expandProblem(visit, [name], { parts, budget });
    if (problem) { issues.push(problem); return; }
    values.parts = budget.values;
  }
  const roots = Object.fromEntries(ROOT_KEYS.map((key) => [key, layout[key]]));
  const budget = { uses: MAX_PART_USES, values: values.roots };
  const problem = expandProblem({ value: roots, path: 'layout', scope: null }, [], { parts, budget });
  if (problem) issues.push(problem);
};

const placedRoots = (layout: Record<string, unknown>, parts: PartTable): Record<string, unknown> => {
  const { parts: _parts, ...roots } = layout;
  const placed = placeParts(roots, { parts, open: [], budget: { uses: MAX_PART_USES } });
  return isRecord(placed) ? placed : roots;
};

const readParts = (layout: Record<string, unknown>, issues: Issues): PartsReading | null => {
  const found: Issues = [];
  const { parts, warnings } = checkPartTable(layout.parts, found);
  if (!found.length) {
    const drawn = ROOT_KEYS.flatMap((key) => valuesIn({ value: layout[key], path: `layout.${key}` }));
    checkIds(drawn, found, false);
    checkUses(drawn, { parts, insidePart: false, issues: found });
    Object.entries(parts).forEach(([name, { node }]) => checkUses(
      valuesIn({ value: node, path: `layout.parts.${name}.node` }), { parts, insidePart: true, issues: found },
    ));
    checkElementDefaults(layout, parts, found);
  }
  if (!found.length && layout.parts !== undefined) checkNesting(layout, parts, found);
  issues.push(...found);
  if (found.length) return null;
  if (layout.parts === undefined) return { plain: layout, warnings, toSource: (list) => [...list] };
  return {
    plain: placedRoots(layout, parts),
    warnings,
    toSource: (list) => toSource(list, layout, parts),
  };
};

export { readParts };
