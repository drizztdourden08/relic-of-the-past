/* @layer tests @kind helper */
import { issueLine } from '@rotp/hud';
import type { HudIssue } from '@rotp/hud';
import { i18n } from './test-i18n';

const issueLines = (issues: readonly HudIssue[]): string[] => issues.map((issue) => issueLine(issue, i18n.text));

export { issueLines };
