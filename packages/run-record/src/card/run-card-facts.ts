/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunCardFacts } from './run-card.type';
import { shownTimes } from '../clock/shown-times';
import { liveCode } from '../code/live-code';
import { seedCode } from '../code/seed-code';
import { raceRulesKept } from '../race/race-rules-kept';
import { runChips } from './run-chips';

const runCardFacts = (run: RunRecord, now: number): RunCardFacts => {
  const { setup, counts, marks, penaltyMs, status } = run;
  const { app, core, romSha1, vanillaSafe, seed, race, build } = setup;
  return {
    status,
    ...shownTimes(run, now),
    penaltyMs,
    seed,
    seedCode: seedCode(setup),
    sittings: run.sittings.length,
    counts,
    vanillaSafe,
    app,
    core,
    romSha1,
    chips: runChips(marks),
    marks,
    code: liveCode(run),
    race: race === undefined ? null : { name: race.name, code: race.code, rulesKept: raceRulesKept(run) },
    build: build ?? null,
  };
};

export { runCardFacts };
