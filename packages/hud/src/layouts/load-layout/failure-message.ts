/* @layer shared-hud @kind logic */
import { issueInEnglish } from '../issue-texts';
import type { Issues } from '../issue-texts';

const failureMessage = (source: string, errors: Issues): string =>
  [`${source} is not a valid HUD layout:`, ...errors.map((error) => `  - ${issueInEnglish(error)}`)].join('\n');

export { failureMessage };
