/* @layer site-kit @kind logic */
import type { RunCheck } from '@rotp/run-record';
import type { CheckRunWords, RunVerdict } from '../CheckRun.type';

const kindOf = ({ ok, problems }: RunCheck): RunVerdict['kind'] => {
  if (ok) return 'whole';
  if (problems.includes('not-a-run')) return 'not-run';
  return problems.every((problem) => problem === 'not-finished') ? 'open' : 'changed';
};

const verdictOf = (check: RunCheck, words: CheckRunWords): RunVerdict => {
  const kind = kindOf(check);
  const texts = { whole: words.whole, changed: words.changed, 'not-run': words.notRun, open: words.problems['not-finished'] };
  const listed = kind === 'changed' ? check.problems.map((problem) => words.problems[problem]) : [];
  return { kind, text: texts[kind], problems: listed };
};

export { verdictOf };
