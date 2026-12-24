/* @layer shared-store @kind logic */
import { PackFileError } from '@rotp/hub-contracts';
import { packFileProblemOf } from './pack-file-problem-of';

const unreadableFile = (err: unknown): PackFileError => {
  const problem = packFileProblemOf(err);
  return new PackFileError(problem === 'unknown' ? 'unreadable' : problem, err instanceof Error ? err.message : String(err));
};

export { unreadableFile };
