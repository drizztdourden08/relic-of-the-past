/* @layer packages @kind logic */
import type { ZodIssue } from 'zod';
import { MOD_MANIFEST_FILE } from '../../manifest/mod-manifest.constants';
import { modManifestSchema } from '../../manifest/mod-manifest-schema';
import { lineOfPath } from '../json/line-of-path';
import type { FindingProblem, ModFinding } from '../mod-finding.type';
import { shownValue } from './shown-value';

const problemsOf = (issue: ZodIssue, value: unknown): (FindingProblem & { field: string })[] => {
  const field = issue.path.join('.');
  if (issue.code === 'unrecognized_keys') return issue.keys.map((key) => ({ kind: 'unknown-field', field: field === '' ? key : `${field}.${key}` }));
  const shown = shownValue(value, issue.path);
  return [shown === null ? { kind: 'missing-field', field } : { kind: 'bad-value', field, detail: shown }];
};

const shapeFindings = (value: unknown, lines: ReadonlyMap<string, number>): ModFinding[] => {
  const read = modManifestSchema.safeParse(value);
  if (read.success) return [];
  return read.error.issues.flatMap((issue) => problemsOf(issue, value))
    .map((problem) => ({ level: 'error', file: MOD_MANIFEST_FILE, line: lineOfPath(lines, problem.field), problem }));
};

export { shapeFindings };
