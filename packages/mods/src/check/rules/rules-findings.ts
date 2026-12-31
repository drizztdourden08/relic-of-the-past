/* @layer packages @kind logic */
import { RuleError, openRulesBox } from '@rotp/mod-rules';
import type { CountedEngine, RulesBox } from '@rotp/mod-rules';
import { MOD_MANIFEST_FILE } from '../../manifest/mod-manifest.constants';
import type { ModManifest } from '../../manifest/mod-manifest.type';
import type { CheckInput } from '../check-input.type';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import type { ModFinding } from '../mod-finding.type';
import { HEAVY_STEPS, TRIAL_SEED } from './trial.constants';
import { tryRules } from './try-rules';
import { unknownRules } from './unknown-rules';

const askedHooks = ({ access }: ModManifest): string[] => access.flatMap((one) => (one.kind === 'game.rules' ? one.hooks : []));

const openerOf = ({ module }: CountedEngine, { adds }: ModManifest): ((code: string) => RulesBox) => {
  const settings = Object.fromEntries(adds.settings.map(({ key, initial }) => [key, initial]));
  return (code) => openRulesBox({ module, code, seed: TRIAL_SEED, settings });
};

const accessFindings = ({ manifest, lines }: CheckInput, file: string, { hooks }: RulesBox): ModFinding[] => {
  const asked = askedHooks(manifest);
  const defined: readonly string[] = hooks;
  return [
    ...defined.filter((hook) => !asked.includes(hook)).map((hook): ModFinding => ({ level: 'warning', file, problem: { kind: 'rules-not-asked', detail: hook } })),
    ...asked.filter((hook) => !defined.includes(hook)).map((hook): ModFinding =>
      ({ level: 'warning', file: MOD_MANIFEST_FILE, line: lineOfPath(lines, 'access'), problem: { kind: 'rules-not-there', detail: hook } })),
  ];
};

const trialFindings = (file: string, box: RulesBox, asked: readonly string[]): ModFinding[] => {
  const { steps, stop } = tryRules(box, asked);
  if (stop !== null) return [{ level: 'warning', file, line: stop.line ?? undefined, problem: { kind: 'rules-stop', hook: stop.hook, detail: stop.text } }];
  return steps > HEAVY_STEPS ? [{ level: 'warning', file, problem: { kind: 'rules-heavy', steps, most: HEAVY_STEPS } }] : [];
};

const rulesFindings = (input: CheckInput): ModFinding[] => {
  const { manifest, files, engine } = input;
  const { rules: file } = manifest;
  const code = file === undefined ? null : textIn(files, file);
  if (file === undefined || code === null || engine === undefined) return [];
  const open = openerOf(engine, manifest);
  try {
    const box = open(code);
    const { names, line } = unknownRules(open, code);
    const unknown = names.map((name): ModFinding => ({ level: 'warning', file, line: line ?? undefined, problem: { kind: 'rules-unknown', detail: name } }));
    return [...unknown, ...accessFindings(input, file, box), ...trialFindings(file, box, askedHooks(manifest))];
  } catch (error) {
    if (!(error instanceof RuleError)) throw error;
    return [{ level: 'error', file, line: error.line ?? undefined, problem: { kind: 'rules-load', detail: error.message } }];
  }
};

export { rulesFindings };
