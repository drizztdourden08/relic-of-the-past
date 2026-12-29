/* @layer renderer-components @kind logic */
import { raceLines } from '@rotp/design';
import type { RunCardContent, RunCardFact } from '@rotp/design';
import { formatRunTime } from '@rotp/run-record';
import type { RunCardFacts } from '@rotp/run-record';
import type { RunCardWords } from '../RunCardDialog.type';
import { romLabel } from './rom-label';

const seedLines = ({ seed, seedCode }: RunCardFacts, words: RunCardWords): RunCardFact[] => {
  if (seed === null || seedCode === null || seed.name === '') return [];
  return [{ label: words.seed, value: seed.name }, { label: words.seedCode, value: seedCode }];
};

const penaltyLines = ({ penaltyMs }: RunCardFacts, words: RunCardWords): RunCardFact[] =>
  penaltyMs > 0 ? [{ label: words.penalty, value: formatRunTime(penaltyMs) }] : [];

const headingOf = ({ race, status, marks }: RunCardFacts, words: RunCardWords): string => {
  if (race === null) return words.headings[status];
  return marks.includes('race-ended') ? words.raceEnded : words.raceHeadings[status] ?? words.headings[status];
};

const runCardContent = (facts: RunCardFacts, words: RunCardWords, goal: readonly RunCardFact[], builds: string | null): RunCardContent => ({
  heading: headingOf(facts, words),
  badge: words.badge,
  title: facts.race?.name ?? null,
  clock: { large: formatRunTime(facts.realMs), small: words.gameTime(formatRunTime(facts.gameMs)) },
  facts: [
    ...raceLines(facts, words),
    ...seedLines(facts, words),
    ...goal,
    { label: words.sittings, value: String(facts.sittings) },
    { label: words.counts, value: words.countsLine(facts.counts) },
    { label: words.states, value: words.statesLine(facts.counts) },
    ...penaltyLines(facts, words),
    ...(facts.race === null ? [{ label: words.vanillaSafe, value: facts.vanillaSafe ? words.on : words.off }] : []),
    { label: words.appRom, value: `${facts.app}, ${romLabel(facts.romSha1)}` },
    ...(builds === null ? [] : [{ label: words.build, value: builds }]),
  ],
  chips: [...facts.chips.map((chip) => words.chips[chip]), words.sittingsChip(facts.sittings)],
  codeLabel: words.runCode,
  code: facts.code,
});

export { runCardContent };
