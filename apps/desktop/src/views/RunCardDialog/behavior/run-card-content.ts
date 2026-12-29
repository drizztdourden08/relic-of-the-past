/* @layer renderer-components @kind logic */
import type { RunCardContent, RunCardFact } from '@rotp/design';
import { formatRunTime } from '@rotp/run-record';
import type { RunCardFacts } from '@rotp/run-record';
import type { RunCardWords } from '../RunCardDialog.type';
import { romLabel } from './rom-label';

const seedLines = ({ seed, seedCode }: RunCardFacts, words: RunCardWords): RunCardFact[] => {
  if (seed === null || seedCode === null || seed.name === '') return [];
  return [{ label: words.seed, value: seed.name }, { label: words.seedCode, value: seedCode }];
};

const raceLinesOf = ({ race, build }: RunCardFacts, words: RunCardWords): RunCardFact[] => [
  ...(race === null ? [] : [
    { label: words.raceCode, value: race.code },
    { label: words.raceRules, value: race.rulesKept ? words.rulesKept : words.rulesBroken },
  ]),
  ...(build === null ? [] : [{ label: words.build, value: build }]),
];

const penaltyLines = ({ penaltyMs }: RunCardFacts, words: RunCardWords): RunCardFact[] =>
  penaltyMs > 0 ? [{ label: words.penalty, value: formatRunTime(penaltyMs) }] : [];

const runCardContent = (facts: RunCardFacts, words: RunCardWords, goal: readonly RunCardFact[]): RunCardContent => ({
  heading: (facts.race === null ? undefined : words.raceHeadings[facts.status]) ?? words.headings[facts.status],
  badge: words.badge,
  title: facts.race?.name ?? null,
  clock: { large: formatRunTime(facts.realMs), small: words.gameTime(formatRunTime(facts.gameMs)) },
  facts: [
    ...raceLinesOf(facts, words),
    ...seedLines(facts, words),
    ...goal,
    { label: words.sittings, value: String(facts.sittings) },
    { label: words.counts, value: words.countsLine(facts.counts) },
    { label: words.states, value: words.statesLine(facts.counts) },
    ...penaltyLines(facts, words),
    ...(facts.race === null ? [{ label: words.vanillaSafe, value: facts.vanillaSafe ? words.on : words.off }] : []),
    { label: words.appRom, value: `${facts.app}, ${romLabel(facts.romSha1)}` },
  ],
  chips: [...facts.chips.map((chip) => words.chips[chip]), words.sittingsChip(facts.sittings)],
  codeLabel: words.runCode,
  code: facts.code,
});

export { runCardContent };
