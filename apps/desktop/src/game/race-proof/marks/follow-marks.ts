/* @layer renderer-lib @kind logic */
import { markText, nextMark } from '@rotp/run-proof';
import { liveProof } from '../live-proof';
import { logSoFar } from '../log-so-far';
import { MARK_EVERY_MS } from '../race-proof.constants';

const makeMark = async (): Promise<void> => {
  const { current } = liveProof;
  const log = current?.recorder.isStarted() === true ? logSoFar() : null;
  const mark = log === null ? null : await nextMark(log);
  if (current !== null && mark !== null) current.mark = markText(mark);
};

const followMarks = (): ReturnType<typeof setInterval> => setInterval(() => {
  liveProof.job = liveProof.job.then(makeMark);
}, MARK_EVERY_MS);

export { followMarks };
