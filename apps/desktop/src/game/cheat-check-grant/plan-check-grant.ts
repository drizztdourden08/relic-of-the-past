/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { itemKeyName, locationKeyOfCheck, standardCheckName, resolveLocalItemId, isWritable, markPlanOf, canGrantVanilla } from '@rotp/randomizer';
import { itemKeyText } from '../record-text/item-key-text';
import { currentRun } from '../randomizer-client/run-kind';
import type { CheckGrantPlan } from '@rotp/randomizer';
import { CLEAR_REFUSAL_KEYS } from './clear-refusal-keys.constants';
import { vanillaItemText } from './vanilla-item-text';

const planCheckGrant = (check: CheckRecord, t: I18n['t']): CheckGrantPlan => {
  const run = currentRun();
  if (run.kind === 'online') {
    return {
      kind: 'blocked',
      reason: t('views-cheats:grant.blocked.online'),
    };
  }
  if (run.kind === 'normal') {
    return canGrantVanilla(check)
      ? { kind: 'vanilla', itemLabel: vanillaItemText(check) }
      : { kind: 'blocked', reason: t('views-cheats:grant.blocked.noTrigger') };
  }
  const { placement } = run;
  const markPlan = markPlanOf(check);
  if (!isWritable(markPlan)) {
    return { kind: 'blocked', reason: t('views-cheats:grant.blocked.cannotClear', { reason: t(CLEAR_REFUSAL_KEYS[markPlan.reason]) }) };
  }
  const item = placement.locations[locationKeyOfCheck(check.id)];
  if (item === undefined) {
    return { kind: 'blocked', reason: t('views-cheats:grant.blocked.nothingPlaced') };
  }
  const itemLabel = itemKeyText(item);
  const itemId = resolveLocalItemId(itemKeyName(item));
  if (itemId === undefined) {
    return { kind: 'blocked', reason: t('views-cheats:grant.blocked.noDirect', { item: itemLabel }) };
  }
  return { kind: 'placed', itemId, itemLabel, locationName: standardCheckName(check.id) };
};

export { planCheckGrant };
