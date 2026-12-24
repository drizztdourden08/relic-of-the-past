/* @layer shared-storage @kind logic */
import type { PackFileProblem } from '@rotp/hub-contracts';
import { SET_FORMAT } from '../format-2';

const headerProblem = (header: unknown): PackFileProblem => {
  const format = (header as { format?: unknown } | null)?.format;
  return typeof format === 'number' && format > SET_FORMAT ? 'newer' : 'unknown';
};

export { headerProblem };
