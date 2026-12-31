/* @layer packages @kind logic */
import type { FindingProblem } from '@rotp/mods';
import { saidOf } from '../../say/said-of';
import { tableText } from '../table-text';
import { SAMPLES } from './messages-text.constants';

const messagesText = (): string => tableText(['Message', 'What to write'], (Object.values(SAMPLES) as FindingProblem[]).map((problem) => {
  const { wrong, write } = saidOf(problem);
  return [wrong, write];
}));

export { messagesText };
