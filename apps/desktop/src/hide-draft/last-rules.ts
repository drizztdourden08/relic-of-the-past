/* @layer renderer-app @kind logic */
import { READY_SETS, parseHideRules } from '@rotp/play-modes';
import type { HideRules } from '@rotp/play-modes';
import { RULES_KEY } from './hide-draft.constants';

const lastRules = {
  read: (): HideRules => {
    try {
      const parsed = parseHideRules(JSON.parse(localStorage.getItem(RULES_KEY) ?? 'null'));
      return parsed.ok ? parsed.rules : READY_SETS.normal;
    } catch {
      return READY_SETS.normal;
    }
  },
  keep: (rules: HideRules): void => localStorage.setItem(RULES_KEY, JSON.stringify(rules)),
};

export { lastRules };
