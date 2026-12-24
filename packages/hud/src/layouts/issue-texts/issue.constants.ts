/* @layer shared-hud @kind constants */
import { LIMIT_ISSUES } from './limit-issues.constants';
import { NAME_ISSUES } from './name-issues.constants';
import { RULE_ISSUES } from './rule-issues.constants';
import { VALUE_ISSUES } from './value-issues.constants';

const ISSUE = { ...VALUE_ISSUES, ...RULE_ISSUES, ...NAME_ISSUES, ...LIMIT_ISSUES };

export { ISSUE };
