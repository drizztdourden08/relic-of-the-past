/* @layer packages @kind logic */
import { accessKeysOf } from '../../library/access-keys-of';
import { MOD_MANIFEST_FILE } from '../../manifest/mod-manifest.constants';
import { mayReach } from '../../net/may-reach';
import { MOD_SCRIPT_BYTES } from '../../read/read-mod.constants';
import type { CheckInput } from '../check-input.type';
import { lineOfPath } from '../json/line-of-path';
import type { ModFinding } from '../mod-finding.type';
import { exportsName } from './exports-name';
import { marksIn } from './marks-in';
import { readScripts } from './read-scripts';
import type { ReadScript } from './read-scripts.type';
import { EXPORT_OF } from './script-findings.constants';
import { APP_IN_PAGE_RE, IMPORT_RE, KEPT_NAME_RE, NET_RE, PAGE_IN_APP_RE, WEB_RE } from './script-marks.constants';

const isAllowed = (address: string, granted: readonly string[]): boolean =>
  address.startsWith('https://') && mayReach(granted, address.slice('https://'.length));

const shapeOf = (script: ReadScript): ModFinding[] => {
  const { file, kind, code } = script;
  const imports = marksIn(script, IMPORT_RE, 'error', ([, , name, , other]) => ({ kind: 'script-import', detail: name ?? other ?? '' }));
  const wanted = EXPORT_OF[kind];
  return exportsName(code, wanted) ? imports : [...imports, { level: 'error', file, problem: { kind: 'script-export', detail: wanted } }];
};

const usesOf = (script: ReadScript, granted: readonly string[]): ModFinding[] => {
  const closed = marksIn(script, WEB_RE, 'warning', ([name]) => ({ kind: 'web-closed', detail: name.replace(KEPT_NAME_RE, '') }));
  if (script.kind === 'page') return [...closed, ...marksIn(script, APP_IN_PAGE_RE, 'warning', () => ({ kind: 'page-uses-app' })).slice(0, 1)];
  return [
    ...closed,
    ...marksIn(script, PAGE_IN_APP_RE, 'warning', ([name]) => ({ kind: 'app-uses-page', detail: name.replace(KEPT_NAME_RE, '') })).slice(0, 1),
    ...marksIn(script, NET_RE, 'warning', ([, , address = '']) => (isAllowed(address, granted) ? null : { kind: 'net-not-asked', detail: address })),
  ];
};

const deafActions = ({ manifest, lines }: CheckInput, scripts: readonly ReadScript[]): ModFinding[] => {
  const code = scripts.find(({ kind }) => kind === 'app')?.code;
  if (code === undefined) return [];
  const isHeard = (id: string): boolean => new RegExp(`(['"\`])${id}\\1`).test(code) || /actions\s*\.\s*on\s*\(\s*[^'"`\s]/.test(code);
  return manifest.adds.actions.flatMap(({ id, opens }, at): ModFinding[] =>
    (opens !== undefined || isHeard(id) ? [] : [{ level: 'warning', file: MOD_MANIFEST_FILE, line: lineOfPath(lines, `adds.actions.${at}`), problem: { kind: 'action-not-heard', detail: id } }]));
};

const scriptFindings = (input: CheckInput): ModFinding[] => {
  const scripts = readScripts(input);
  const granted = accessKeysOf(input.manifest);
  const large = scripts.filter(({ code }) => code.length > MOD_SCRIPT_BYTES)
    .map(({ file }): ModFinding => ({ level: 'error', file, problem: { kind: 'too-large', detail: file } }));
  return [...large, ...scripts.flatMap((script) => [...shapeOf(script), ...usesOf(script, granted)]), ...deafActions(input, scripts)];
};

export { scriptFindings };
