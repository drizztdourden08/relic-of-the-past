/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { canGrantVanilla, planOriginalGrant, vanillaItemLabelOf } from '@rotp/randomizer';
import type { CheckGrantPlan } from '@rotp/randomizer';
import { ORIGINAL_REFUSAL_MESSAGES } from './cheat-check-grant.constants';

const planNormalGrant = (check: CheckRecord, t: I18n['t']): CheckGrantPlan => {
  if (canGrantVanilla(check)) return { kind: 'vanilla', itemLabel: vanillaItemLabelOf(check) };
  const plan = planOriginalGrant(check);
  if ('refusal' in plan) return { kind: 'blocked', reason: t(ORIGINAL_REFUSAL_MESSAGES[plan.refusal]) };
  return { kind: 'original', ...plan };
};

export { planNormalGrant };
