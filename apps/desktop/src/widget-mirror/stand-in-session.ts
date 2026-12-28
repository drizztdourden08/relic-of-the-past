/* @layer renderer-app @kind logic */
import type { RandomizerSession, SessionStatus } from '@drizztdourden08/brock-randomizer/session';
import { mirroredReports } from './mirrored-reports';

const noop = (): void => undefined;

const standInSession = (kind: string, status: SessionStatus): RandomizerSession => ({
  kind,
  status,
  start: () => Promise.resolve(),
  stop: noop,
  reportCheck: noop,
  reported: () => mirroredReports.keys,
});

export { standInSession };
