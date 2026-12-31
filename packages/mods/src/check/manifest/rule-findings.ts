/* @layer packages @kind logic */
import { MOD_SETTINGS_PAGES } from '../../limits/settings-pages.constants';
import { manifestProblems } from '../../manifest/manifest-problems';
import { MOD_MANIFEST_FILE } from '../../manifest/mod-manifest.constants';
import type { ModManifest } from '../../manifest/mod-manifest.type';
import type { ModProblem } from '../../manifest/mod-problem.type';
import { lineOfPath } from '../json/line-of-path';
import type { FindingProblem, ModFinding } from '../mod-finding.type';

const fieldOf = (problem: ModProblem): string => {
  if (problem.kind === 'too-dark') return `adds.colours.${problem.detail.split(' ')[0] ?? ''}`;
  if (problem.kind !== 'bad-field') return '';
  return problem.field === 'adds.values' ? `${problem.field}.${problem.detail}` : problem.field;
};

const ruleFindings = (manifest: ModManifest, lines: ReadonlyMap<string, number>): ModFinding[] => {
  const found = (problem: FindingProblem, field: string): ModFinding => ({ level: 'error', file: MOD_MANIFEST_FILE, line: lineOfPath(lines, field), problem });
  const strange = manifest.adds.settings.flatMap(({ page }, at) =>
    (MOD_SETTINGS_PAGES.has(page) ? [] : [found({ kind: 'unknown-page', detail: page }, `adds.settings.${at}.page`)]));
  return [...manifestProblems(manifest).map((problem) => found(problem, fieldOf(problem))), ...strange];
};

export { ruleFindings };
