/* @layer renderer-lib @kind logic */
import { runFileText, sha256Hex } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import type { RaceSession } from '@rotp/race-lobby';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { useRunStore } from '@app/stores/run-store';
import type { Reporting } from './race-lobby.type';
import { PROGRESS_EVERY_MS } from './race-lobby.constants';
import { raceProgressNow } from './race-progress-now';

const current: { reporting: Reporting | null } = { reporting: null };

const tellEnd = ({ report }: RaceSession, run: RunRecord): boolean => {
  if (run.status === 'given-up') return report.forfeit();
  return run.status === 'finished' && report.finished({ timeMs: run.realMs, runHash: sha256Hex(runFileText(run)) });
};

const tellProgress = ({ session, told }: Reporting): void => {
  const paused = peekInputManager()?.isPaused() ?? false;
  if (paused !== told.paused && session.report.paused(paused)) told.paused = paused;
  const values = raceProgressNow();
  if (values[0] !== told.done && session.report.progress({ values })) [told.done] = values;
};

const tell = (): void => {
  const { reporting } = current;
  const { run, profileId } = useRunStore.getState();
  if (reporting === null || run === null || profileId !== reporting.profileId || run.setup.race === undefined) return;
  const { session, told } = reporting;
  if (told.ended || session.state.phase !== 'running' || session.state.status !== 'joined') return;
  if (!told.started) told.started = session.report.started();
  told.ended = tellEnd(session, run);
  if (!told.ended) tellProgress(reporting);
};

const stop = (): void => {
  current.reporting?.stop();
  current.reporting = null;
};

const start = (profileId: string, session: RaceSession): void => {
  stop();
  const timer = setInterval(tell, PROGRESS_EVERY_MS);
  const unfollow = useRunStore.subscribe(({ run }, before) => {
    if (run?.status !== before.run?.status) tell();
  });
  current.reporting = {
    profileId, session,
    told: { started: false, ended: false, paused: false, done: -1 },
    stop: () => {
      clearInterval(timer);
      unfollow();
    },
  };
};

const raceReporter = { start, stop, tell };

export { raceReporter };
