/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RunStatus } from '@rotp/run-record';

const RUN_HISTORY_ROWS = 20;
const ALL_COLUMNS_MIN_REM = 28;

const runStatusNames = (t: I18n['t']): Record<RunStatus, string> => ({
  running: t('profiles:home.runs.status.running'),
  break: t('profiles:home.runs.status.break'),
  finished: t('profiles:home.runs.status.finished'),
  'given-up': t('profiles:home.runs.status.given-up'),
});

export { ALL_COLUMNS_MIN_REM, RUN_HISTORY_ROWS, runStatusNames };
