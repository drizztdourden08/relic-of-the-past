/* @layer renderer-lib @kind logic */
import { runFileText, sha256Hex } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { isHostedRace } from '@rotp/race-lobby';
import type { RaceSession } from '@rotp/race-lobby';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { markNow } from '@app/game/race-proof';
import { useRunStore } from '@app/stores/run-store';
import type { Reporting } from './race-lobby.type';
import { PROGRESS_EVERY_MS, REPORT_GAP_MS } from './race-lobby.constants';
import { raceProgressNow } from './race-progress-now';

const current: { reporting: Reporting | null } = { reporting: null };

const tellEnd = ({ report, state }: RaceSession, run: RunRecord): boolean => {
  if (run.status === 'given-up') return report.forfeit();
  if (isHostedRace(state)) return run.status === 'finished';
  return run.status === 'finished' && report.finished({ timeMs: run.realMs, runHash: sha256Hex(runFileText(run)) });
};

const progressNow = ({ session: { report, state }, told }: Reporting): boolean => {
  const paused = peekInputManager()?.isPaused() ?? false;
  if (paused !== told.paused) {
    told.paused = report.paused(paused) ? paused : told.paused;
    return true;
  }
  if (isHostedRace(state)) return false;
  const values = raceProgressNow();
  const mark = markNow();
  if (values[0] === told.done && mark === told.mark) return false;
  if (!report.progress({ values, ...(mark === null ? {} : { text: mark }) })) return false;
  Object.assign(told, { done: values[0], mark });
  return true;
};

const tellStep = ({ session, told, ...reporting }: Reporting, run: RunRecord): void => {
  const now = Date.now();
  if (!told.started) {
    told.started = session.report.started();
    told.sentAt = now;
    return;
  }
  told.ended = tellEnd(session, run);
  if (told.ended || now - told.sentAt < REPORT_GAP_MS) return;
  if (progressNow({ session, told, ...reporting })) told.sentAt = now;
};

const tell = (): void => {
  const { reporting } = current;
  const { run, profileId } = useRunStore.getState();
  if (reporting === null || run === null || profileId !== reporting.profileId || run.setup.race === undefined) return;
  const { session: { state }, told } = reporting;
  if (told.ended || state.phase !== 'running' || state.status !== 'joined') return;
  tellStep(reporting, run);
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
    told: { started: false, ended: false, paused: false, done: -1, mark: null, sentAt: 0 },
    stop: () => {
      clearInterval(timer);
      unfollow();
    },
  };
};

const raceReporter = { start, stop, tell };

export { raceReporter };
