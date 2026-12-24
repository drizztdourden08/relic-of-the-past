/* @layer shared-hud @kind logic */
import { issueEnglishHolder } from './issue-english-holder';
import { issueLine } from './issue-line';
import type { HudIssue } from './issue-texts.type';

const issueInEnglish = (issue: HudIssue): string => issueLine(issue, (text) => issueEnglishHolder.resolve(text));

export { issueInEnglish };
