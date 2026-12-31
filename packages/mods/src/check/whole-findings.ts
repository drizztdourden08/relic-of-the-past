/* @layer packages @kind logic */
import { filesIn } from '../archive/files-in';
import { MOD_MANIFEST_FILE } from '../manifest/mod-manifest.constants';
import type { ModProblem } from '../manifest/mod-problem.type';
import { readMod } from '../read/read-mod';
import type { CheckInput } from './check-input.type';
import type { ModFinding } from './mod-finding.type';

const fileOf = (problem: ModProblem, files: CheckInput['files']): string => {
  if ('file' in problem && typeof problem.file === 'string') return problem.file.split(' ')[0] ?? MOD_MANIFEST_FILE;
  const named = 'detail' in problem ? problem.detail.split(':')[0] ?? '' : '';
  return files.has(named) ? named : MOD_MANIFEST_FILE;
};

const wholeFindings = async ({ manifest: { id }, files }: CheckInput): Promise<ModFinding[]> => {
  const read = await readMod(filesIn(id, files), id);
  return read.ok ? [] : [{ level: 'error', file: fileOf(read.problem, files), problem: read.problem }];
};

export { wholeFindings };
