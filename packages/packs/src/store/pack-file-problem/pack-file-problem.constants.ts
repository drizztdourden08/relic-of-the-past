/* @layer shared-store @kind constants */
import type { PackFileProblem } from '@rotp/hub-contracts';

const PROBLEM_PATTERNS: readonly (readonly [RegExp, PackFileProblem])[] = [
  [/ERR_FS_FILE_TOO_LARGE|greater than 2 GiB|too large to (?:import|save)/, 'too-large'],
  [/^That file is not a (?:names pack|layered MSU pack)\./, 'wrong-kind'],
  [/^This archive has no /, 'wrong-kind'],
  [/^This pack is made for /, 'wrong-kind'],
  [/^This pack declares format version (?:[2-9]|[1-9]\d+),/, 'newer'],
  [/^This pack declares format version /, 'damaged'],
  [/^This names pack cannot be used\. format: [^;]*(?:$|; (?!id: ))/, 'newer'],
  [/^This names pack cannot be used\. /, 'damaged'],
  [/is missing its pack details or track list/, 'damaged'],
  [/incomplete or damaged|may be damaged|corrupted zip/i, 'damaged'],
];

export { PROBLEM_PATTERNS };
