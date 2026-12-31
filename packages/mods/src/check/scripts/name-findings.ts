/* @layer packages @kind logic */
import { REFUSED_SPRITES, RULE_CALL_NAMES } from '@rotp/mod-rules/reference';
import { MOD_APP_CALLS, MOD_PAGE_CALLS } from '../../limits/known-calls.constants';
import { BASE_LANGUAGE } from '../../text/mod-text.constants';
import type { CheckInput } from '../check-input.type';
import { textIn } from '../json/text-in';
import type { ModFinding } from '../mod-finding.type';
import { newRooms } from '../rules/new-rooms';
import { lineKeys } from '../texts/line-keys';
import { textsIn } from '../texts/texts-in';
import { marksIn } from './marks-in';
import { APP_NAME_MARKS, PAGE_NAME_MARKS, RULE_NAME_MARKS, SPAWN_RE, callsPattern } from './name-marks.constants';
import type { NameMark } from './name-marks.constants';
import { readScripts } from './read-scripts';
import type { ReadScript } from './read-scripts.type';
import { withoutComments } from './without-comments';
import type { Knows } from './name-findings.type';

const knownIn = (input: CheckInput, rules: string): Knows => {
  const { manifest: { adds, people, items } } = input;
  const rooms = newRooms(input);
  const english = textsIn(input).find(({ language }) => language === BASE_LANGUAGE)?.values ?? {};
  return {
    setting: (name) => adds.settings.some(({ key }) => key === name),
    value: (name) => Object.hasOwn(adds.values, name),
    page: (name) => adds.pages.some(({ id }) => id === name),
    message: (name) => ['\'', '"', '`'].some((quote) => rules.includes(`${quote}${name}${quote}`)),
    text: (name) => Object.hasOwn(english, name),
    line: (name) => lineKeys(input.files).includes(name),
    room: (name) => rooms.includes(name),
    person: (name) => people.includes(name),
    item: (name) => items.includes(name),
  };
};

const unknownNames = (script: ReadScript, marks: readonly NameMark[], knows: Knows): ModFinding[] => marks.flatMap(({ pattern, what }) =>
  marksIn(script, pattern, 'warning', ([, , name = '']) => (knows[what](name) ? null : { kind: 'unknown-key', what, detail: name })));

const unknownCalls = (script: ReadScript, front: string, names: readonly string[]): ModFinding[] =>
  marksIn(script, callsPattern(front), 'warning', ([, base = '', first = '', second]) => {
    const isKnown = names.includes(first) || (second === undefined ? names.some((name) => name.startsWith(`${first}.`)) : names.includes(`${first}.${second}`));
    if (isKnown) return null;
    const isGroup = second !== undefined && names.some((name) => name.startsWith(`${first}.`));
    return { kind: 'unknown-call', detail: [base, first, ...(isGroup ? [second] : [])].join('.') };
  });

const ruleNames = (group: string): string[] => RULE_CALL_NAMES.flatMap((name) => (name.startsWith(`${group}.`) ? [name.slice(group.length + 1)] : []));

const nameFindings = (input: CheckInput): ModFinding[] => {
  const file = input.manifest.rules;
  const rules = withoutComments(file === undefined ? '' : textIn(input.files, file) ?? '');
  const knows = knownIn(input, rules);
  const own = readScripts(input).flatMap((script) => (script.kind === 'app'
    ? [...unknownNames(script, APP_NAME_MARKS, knows), ...unknownCalls(script, 'app', MOD_APP_CALLS)]
    : [...unknownNames(script, PAGE_NAME_MARKS, knows), ...unknownCalls(script, 'page', MOD_PAGE_CALLS)]));
  if (file === undefined) return own;
  const script: ReadScript = { file, kind: 'app', code: rules };
  const refused = marksIn(script, SPAWN_RE, 'warning', ([, type = '']) => (REFUSED_SPRITES.includes(Number(type)) ? { kind: 'spawn-refused', detail: type } : null));
  return [...own, ...refused, ...unknownNames(script, RULE_NAME_MARKS, knows), ...unknownCalls(script, 'game', ruleNames('game')), ...unknownCalls(script, 'ram', ruleNames('ram'))];
};

export { nameFindings };
