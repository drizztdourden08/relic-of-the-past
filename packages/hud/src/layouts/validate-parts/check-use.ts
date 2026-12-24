/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, nonEmptyText } from '../validate-box';
import { inputProblem } from './input-problem';
import { ownEntry } from './own-entry';
import type { HudPart } from '../../types/hud-part';
import type { Fields, PartUseRecord, UseSite } from './validate-parts.type';

const checkGiven = (name: string, { inputs = {} }: HudPart, given: Fields, site: UseSite): void => {
  const { issues, insidePart } = site;
  const path = `${site.path}.element.with`;
  Object.keys(given).filter((key) => !Object.hasOwn(inputs, key))
    .forEach((key) => issues.push({ path: `${path}.${key}`, message: ISSUE.noInput(name, key) }));
  Object.entries(inputs).forEach(([key, input]) => {
    if (!Object.hasOwn(given, key)) {
      if (input.default === undefined) issues.push({ path: `${path}.${key}`, message: ISSUE.inputNeeded(name) });
      return;
    }
    const problem = inputProblem({ kind: input.kind, value: given[key], path: `${path}.${key}`, insidePart });
    if (problem) issues.push(problem);
  });
};

const checkUse = ({ id, element }: PartUseRecord, site: UseSite): void => {
  const { path, parts, issues } = site;
  if (!nonEmptyText(id)) issues.push({ path: `${path}.id`, message: ISSUE.needsText('part-use', 'id') });
  checkKeys(element, ['type', 'name', 'with'], `${path}.element`, issues);
  const name = nonEmptyText(element.name);
  const part = ownEntry(parts, name);
  if (!part) { issues.push({ path: `${path}.element.name`, message: ISSUE.noPart(name) }); return; }
  const given: unknown = element.with ?? {};
  if (!isRecord(given)) {
    issues.push({ path: `${path}.element.with`, message: ISSUE.shape('{ input: value }') });
    return;
  }
  checkGiven(name, part, given, site);
};

export { checkUse };
