/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { FindingProblem } from '@rotp/mods';
import { FINDING_TEXTS } from './finding-texts.constants';
import type { OwnFinding } from './finding-texts.type';
import { problemText } from './problem-text';

const isOwn = (problem: FindingProblem): problem is OwnFinding => problem.kind in FINDING_TEXTS;

const findingText = (problem: FindingProblem): Text => (
  isOwn(problem) ? (FINDING_TEXTS[problem.kind] as (one: OwnFinding) => Text)(problem) : problemText(problem)
);

export { findingText };
