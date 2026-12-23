/* @layer shared-hud @kind logic */
import { HUD_INPUT_KINDS } from '../../schema';
import { checkKeys, isRecord } from '../validate-box';
import { inputProblem } from './input-problem';
import { INPUT_NAME } from './validate-parts.constants';
import type { Issues } from '../validate-box';
import type { Visit } from './validate-parts.type';

const KIND_NAMES = HUD_INPUT_KINDS.map(({ kind }) => kind);

const checkInput = (name: string, { value, path }: Visit, issues: Issues): void => {
  if (!INPUT_NAME.test(name)) issues.push(`${path}: an input name starts with a letter and holds only letters and digits`);
  if (!isRecord(value)) { issues.push(`${path}: expected { kind, default }`); return; }
  checkKeys(value, ['kind', 'default'], path, issues);
  const kind = KIND_NAMES.find((one) => one === value.kind);
  if (!kind) { issues.push(`${path}.kind: expected one of ${KIND_NAMES.join(', ')}`); return; }
  const problem = inputProblem({ kind, value: value.default, path: `${path}.default`, insidePart: false });
  if (problem) issues.push(problem);
};

const checkInputs = ({ value, path }: Visit, issues: Issues): string[] => {
  if (value === undefined) return [];
  if (!isRecord(value)) { issues.push(`${path}: expected { name: { kind, default } }`); return []; }
  Object.entries(value).forEach(([name, input]) => checkInput(name, { value: input, path: `${path}.${name}` }, issues));
  return Object.keys(value);
};

export { checkInputs };
