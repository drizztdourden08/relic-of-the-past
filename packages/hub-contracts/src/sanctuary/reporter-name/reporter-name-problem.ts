/* @layer shared-sanctuary @kind logic */
import { holdsEmail } from '../../hub/names/holds-email';
import { HIDDEN_CHARS, MASTODON_NAME, MAX_REPORTER_NAME_CHARS } from './reporter-name.constants';
import type { ReporterName, ReporterNameProblem } from './reporter-name.type';

const reporterNameProblem = ({ platform, name }: ReporterName): ReporterNameProblem | null => {
  const typed = name.trim();
  if (typed.length > MAX_REPORTER_NAME_CHARS) return 'too-long';
  if (HIDDEN_CHARS.test(typed)) return 'hidden-characters';
  if (platform === 'mastodon' && MASTODON_NAME.test(typed)) return null;
  return holdsEmail(typed) ? 'email' : null;
};

export { reporterNameProblem };
