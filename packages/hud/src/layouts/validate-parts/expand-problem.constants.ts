/* @layer shared-hud @kind constants */
import { ISSUE } from '../issue-texts';
import { MAX_VALUES } from '../validate-size/validate-size.constants';
import type { HudIssue } from '../issue-texts';

const TOO_MANY: HudIssue = { path: 'layout.parts', message: ISSUE.partsTooBig(MAX_VALUES) };

export { TOO_MANY };
