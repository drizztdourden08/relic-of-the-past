/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunProblem } from './check-run.type';
import { gameMsOf } from '../clock/game-ms-of';
import { CLOCK_SLACK_MS, CLOCK_SLACK_SHARE } from './code.constants';

const setBack = (run: RunRecord): boolean =>
  run.sittings.some(({ from }, index) => from < (run.sittings[index - 1]?.to ?? from));

const tooMuchGame = (run: RunRecord): boolean =>
  !run.setup.rules.turbo && gameMsOf(run.frames) > run.realMs * CLOCK_SLACK_SHARE + CLOCK_SLACK_MS;

const clockProblems = (run: RunRecord): RunProblem[] =>
  (run.setup.race !== undefined && (setBack(run) || tooMuchGame(run)) ? ['clock-behind'] : []);

export { clockProblems };
