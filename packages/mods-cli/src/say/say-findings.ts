/* @layer packages @kind logic */
import type { ModFinding } from '@rotp/mods';
import { saidOf } from './said-of';
import { say } from './say';

const placeOf = ({ file, line }: ModFinding): string => {
  if (file === '') return 'the mod';
  return line === undefined ? file : `${file}:${line}`;
};

const plural = (count: number, word: string): string => `${count} ${word}${count === 1 ? '' : 's'}`;

const sayFindings = (findings: readonly ModFinding[], asJson: boolean): number => {
  const errors = findings.filter(({ level }) => level === 'error').length;
  const said = findings.map((finding) => ({ ...finding, ...saidOf(finding.problem) }));
  if (asJson) {
    say(JSON.stringify({ ok: errors === 0, errors, warnings: findings.length - errors, findings: said }, null, 2));
    return errors === 0 ? 0 : 1;
  }
  for (const one of said) {
    say(`${one.level} ${placeOf(one)}`);
    say(`  ${one.wrong}`);
    say(`  Write: ${one.write}`);
  }
  say(findings.length === 0 ? 'No faults found.' : `${plural(errors, 'error')}, ${plural(findings.length - errors, 'warning')}.`);
  return errors === 0 ? 0 : 1;
};

export { sayFindings };
