/* @layer shared-hud @kind logic */
import { WHOLE_INPUT } from '../../engine/with-parts/with-parts.constants';
import { KIND_RULES } from './input-problem.constants';
import type { HudIssue } from '../issue-texts';
import type { GivenInput } from './validate-parts.type';

const inputProblem = ({ kind, value, path, insidePart }: GivenInput): HudIssue | null => {
  const { fits, expected } = KIND_RULES[kind];
  if (value === null || value === undefined || fits(value)) return null;
  if (insidePart && typeof value === 'string' && WHOLE_INPUT.test(value)) return null;
  return { path, message: expected() };
};

export { inputProblem };
