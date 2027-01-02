/* @layer packages @kind logic */
import { RuleError, openRulesBox } from '@rotp/mod-rules';
import type { CountedEngine, RuleSettings, RulesBox } from '@rotp/mod-rules';
import { MOD_MANIFEST_FILE } from '../../manifest/mod-manifest.constants';
import type { ModManifest } from '../../manifest/mod-manifest.type';
import { FIRST_RULE_ITEM } from '../../items/mod-items.constants';
import type { CheckInput } from '../check-input.type';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import type { ModFinding } from '../mod-finding.type';
import { lineKeys } from '../texts/line-keys';
import { newRooms } from './new-rooms';
import { settingsToTry } from './settings-to-try';
import { HEAVY_STEPS, TRIAL_ENTRANCE, TRIAL_LINE, TRIAL_SEED } from './trial.constants';
import type { TrialStop } from './trial.type';
import { tryRules } from './try-rules';
import { unknownRules } from './unknown-rules';

const askedHooks = ({ access }: ModManifest): string[] => access.flatMap((one) => (one.kind === 'game.rules' ? one.hooks : []));

const numbered = (names: readonly string[], first: number): Record<string, number> => Object.fromEntries(names.map((name, at) => [name, first + at]));

const openerOf = (input: CheckInput, { module }: CountedEngine, settings: RuleSettings): ((code: string) => RulesBox) =>
  (code) => openRulesBox({ module, code, seed: TRIAL_SEED, settings, lines: numbered(lineKeys(input.files), TRIAL_LINE), rooms: numbered(newRooms(input), TRIAL_ENTRANCE), people: numbered(input.manifest.people, 0), items: numbered(input.manifest.items, FIRST_RULE_ITEM) });

const accessFindings = ({ manifest, lines }: CheckInput, file: string, { hooks, sprites }: RulesBox): ModFinding[] => {
  const asked = askedHooks(manifest);
  const defined: readonly string[] = hooks;
  const isAlone = hooks.includes('sprite') && sprites.length === 0;
  return [
    ...(isAlone ? [{ level: 'warning', file, problem: { kind: 'rules-no-sprites' } } satisfies ModFinding] : []),
    ...defined.filter((hook) => !asked.includes(hook)).map((hook): ModFinding => ({ level: 'warning', file, problem: { kind: 'rules-not-asked', detail: hook } })),
    ...asked.filter((hook) => !defined.includes(hook)).map((hook): ModFinding =>
      ({ level: 'warning', file: MOD_MANIFEST_FILE, line: lineOfPath(lines, 'access'), problem: { kind: 'rules-not-there', detail: hook } })),
  ];
};

const trialFindings = (file: string, boxes: readonly (() => RulesBox)[], asked: readonly string[]): ModFinding[] => {
  let steps = 0;
  let stop: TrialStop | null = null;
  for (const open of boxes) {
    const trial = tryRules(open(), asked);
    steps = Math.max(steps, trial.steps);
    stop ??= trial.stop;
    if (stop !== null) break;
  }
  if (stop !== null) return [{ level: 'warning', file, line: stop.line ?? undefined, problem: { kind: 'rules-stop', hook: stop.hook, detail: stop.text } }];
  return steps > HEAVY_STEPS ? [{ level: 'warning', file, problem: { kind: 'rules-heavy', steps, most: HEAVY_STEPS } }] : [];
};

const rulesFindings = (input: CheckInput): ModFinding[] => {
  const { manifest, files, engine } = input;
  const { rules: file } = manifest;
  const code = file === undefined ? null : textIn(files, file);
  if (file === undefined || code === null || engine === undefined) return [];
  const [initial = {}, ...others] = settingsToTry(manifest);
  const open = openerOf(input, engine, initial);
  try {
    const box = open(code);
    const { names, line } = unknownRules(open, code);
    const unknown = names.map((name): ModFinding => ({ level: 'warning', file, line: line ?? undefined, problem: { kind: 'rules-unknown', detail: name } }));
    return [...unknown, ...accessFindings(input, file, box), ...trialFindings(file, [() => box, ...others.map((settings) => () => openerOf(input, engine, settings)(code))], askedHooks(manifest))];
  } catch (error) {
    if (!(error instanceof RuleError)) throw error;
    return [{ level: 'error', file, line: error.line ?? undefined, problem: { kind: 'rules-load', detail: error.message } }];
  }
};

export { rulesFindings };
