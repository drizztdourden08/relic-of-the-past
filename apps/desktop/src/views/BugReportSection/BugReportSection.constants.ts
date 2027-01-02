/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { MAX_REPORTER_NAME_CHARS } from '@rotp/hub-contracts';
import type { ReporterNameProblem } from '@rotp/hub-contracts';

const PROBLEM_TEXTS: Record<ReporterNameProblem, Text> = {
  'too-long': msg('views-bug-report-section:name.tooLong', { max: MAX_REPORTER_NAME_CHARS }),
  'hidden-characters': msg('views-bug-report-section:name.hidden'),
  email: msg('views-bug-report-section:name.email'),
};

export { PROBLEM_TEXTS };
