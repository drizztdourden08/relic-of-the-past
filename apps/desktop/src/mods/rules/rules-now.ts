/* @layer renderer-other @kind logic */
import type { RunningRules } from './rules.type';

const rulesNow: { running: RunningRules | null } = { running: null };

export { rulesNow };
