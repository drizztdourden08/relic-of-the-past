/* @layer shared-hud @kind logic */
import type { HudIssue, Issues } from '../issue-texts';

const reportMissing = (raw: unknown, issue: HudIssue, issues: Issues): undefined => {
  if (raw === undefined) issues.push(issue);
  return undefined;
};

export { reportMissing };
