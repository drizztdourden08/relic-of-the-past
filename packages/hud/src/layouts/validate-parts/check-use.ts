/* @layer shared-hud @kind logic */
import { checkKeys, isRecord, nonEmptyText } from '../validate-box';
import { inputProblem } from './input-problem';
import { ownEntry } from './own-entry';
import type { HudPart } from '../../types/hud-part';
import type { Fields, PartUseRecord, UseSite } from './validate-parts.type';

const checkGiven = (name: string, { inputs = {} }: HudPart, given: Fields, site: UseSite): void => {
  const { issues, insidePart } = site;
  const path = `${site.path}.element.with`;
  Object.keys(given).filter((key) => !Object.hasOwn(inputs, key))
    .forEach((key) => issues.push(`${path}.${key}: the part '${name}' has no input called '${key}'`));
  Object.entries(inputs).forEach(([key, input]) => {
    if (!Object.hasOwn(given, key)) {
      if (input.default === undefined) issues.push(`${path}.${key}: the part '${name}' needs this input`);
      return;
    }
    const problem = inputProblem({ kind: input.kind, value: given[key], path: `${path}.${key}`, insidePart });
    if (problem) issues.push(problem);
  });
};

const checkUse = ({ id, element }: PartUseRecord, site: UseSite): void => {
  const { path, parts, issues } = site;
  if (!nonEmptyText(id)) issues.push(`${path}.id: a part needs an id where it is used`);
  checkKeys(element, ['type', 'name', 'with'], `${path}.element`, issues);
  const name = nonEmptyText(element.name);
  const part = ownEntry(parts, name);
  if (!part) { issues.push(`${path}.element.name: there is no part called '${name}'`); return; }
  const given: unknown = element.with ?? {};
  if (!isRecord(given)) { issues.push(`${path}.element.with: expected { input: value }`); return; }
  checkGiven(name, part, given, site);
};

export { checkUse };
