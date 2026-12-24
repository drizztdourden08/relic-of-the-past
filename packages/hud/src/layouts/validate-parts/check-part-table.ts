/* @layer shared-hud @kind logic */
import { checkKeys, isRecord } from '../validate-box';
import { checkIds } from './check-ids';
import { checkInputs } from './check-inputs';
import { checkMarks } from './check-marks';
import { COMMENT, PART_NAME } from './validate-parts.constants';
import { valuesIn } from './values-in';
import type { Issues } from '../validate-box';
import type { ReflowWarning } from '../validate-motion-warnings';
import type { PartTable, Visit } from './validate-parts.type';

const checkPart = (name: string, { value, path }: Visit, issues: Issues): ReflowWarning[] => {
  if (!PART_NAME.test(name)) issues.push(`${path}: a part name holds only small letters, digits and dashes`);
  if (!isRecord(value)) { issues.push(`${path}: expected { inputs, node }`); return []; }
  checkKeys(value, ['inputs', 'node'], path, issues);
  const inputs = checkInputs({ value: value.inputs, path: `${path}.inputs` }, issues);
  const { node } = value;
  if (!isRecord(node) || (node.kind !== 'container' && node.kind !== 'element')) {
    issues.push(`${path}.node: a part needs one node`);
    return [];
  }
  const visits = valuesIn({ value: node, path: `${path}.node` });
  checkIds(visits, issues, true);
  return checkMarks(name, inputs, visits, issues);
};

const checkPartTable = (value: unknown, issues: Issues): { parts: PartTable; warnings: ReflowWarning[] } => {
  if (value === undefined) return { parts: {}, warnings: [] };
  if (!isRecord(value)) { issues.push('layout.parts: expected { name: part }'); return { parts: {}, warnings: [] }; }
  const entries = Object.entries(value).filter(([name]) => name !== COMMENT);
  const before = issues.length;
  const warnings = entries.flatMap(([name, part]) => checkPart(name, { value: part, path: `layout.parts.${name}` }, issues));
  return { parts: issues.length === before ? Object.fromEntries(entries) as PartTable : {}, warnings };
};

export { checkPartTable };
