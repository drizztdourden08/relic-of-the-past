/* @layer shared-store @kind constants */
import type { PackFileProblem } from '@rotp/hub-contracts';
import type { NamesPackProblem } from '@rotp/languages';

const PROBLEM_PATTERNS: readonly (readonly [RegExp, PackFileProblem])[] = [
  [/ERR_FS_FILE_TOO_LARGE|greater than 2 GiB|too large to (?:import|save)/, 'too-large'],
  [/^That file is not a layered MSU pack\./, 'wrong-kind'],
  [/^This archive has no /, 'wrong-kind'],
  [/^This pack is made for /, 'wrong-kind'],
  [/^This pack declares format version (?:[2-9]|[1-9]\d+),/, 'newer'],
  [/^This pack declares format version /, 'damaged'],
  [/is missing its pack details or track list/, 'damaged'],
  [/incomplete or damaged|may be damaged|corrupted zip/i, 'damaged'],
];

const NAMES_PROBLEMS: Record<NamesPackProblem, PackFileProblem> = {
  'not-a-pack': 'wrong-kind',
  damaged: 'damaged',
  'too-large': 'too-large',
  newer: 'newer',
  mistake: 'damaged',
  'built-in': 'unknown',
};

export { NAMES_PROBLEMS, PROBLEM_PATTERNS };
