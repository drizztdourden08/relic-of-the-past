/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { itemKeyName, locationKeyOfCheck, standardCheckName, resolveLocalItemId, isWritable, markPlanOf } from '@rotp/randomizer';
import { itemKeyText } from '../record-text/item-key-text';
import { currentRun } from '../randomizer-client/run-kind';
import type { CheckGrantPlan } from '@rotp/randomizer';
import { MARK_REFUSAL_MESSAGES } from './cheat-check-grant.constants';
import { planNormalGrant } from './plan-normal-grant';

const planCheckGrant = (check: CheckRecord, t: I18n['t'], hideItem = false): CheckGrantPlan => {
  const run = currentRun();
  if (run.kind === 'online') {
    return {
      kind: 'blocked',
      reason: t('views-cheats:grant.blocked.online'),
    };
  }
  if (run.kind === 'normal') return planNormalGrant(check, t);
  const { placement } = run;
  const markPlan = markPlanOf(check);
  if (!isWritable(markPlan)) {
    const reason = t(MARK_REFUSAL_MESSAGES[markPlan.refusal]);
    return { kind: 'blocked', reason: t('views-cheats:grant.blocked.cannotClear', { reason }) };
  }
  const item = placement.locations[locationKeyOfCheck(check.id)];
  if (item === undefined) {
    return { kind: 'blocked', reason: t('views-cheats:grant.blocked.nothingPlaced') };
  }
  const itemLabel = hideItem ? t('views-game-layer:streamer.hidden') : itemKeyText(item);
  const itemId = resolveLocalItemId(itemKeyName(item));
  if (itemId === undefined) {
    return { kind: 'blocked', reason: t('views-cheats:grant.blocked.noDirect', { item: itemLabel }) };
  }
  return { kind: 'placed', itemId, itemLabel, locationName: standardCheckName(check.id) };
};

export { planCheckGrant };
