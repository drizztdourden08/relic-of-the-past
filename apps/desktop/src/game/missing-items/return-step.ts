/* @layer bridge-wasm @kind logic */
import type { ItemKey, PhysicalPlan } from '@rotp/randomizer';
import { handOver } from './hand-over';
import { isCalm } from './is-calm';
import { CALM_LOOKS } from './missing-items.constants';
import type { ReturnRound } from './missing-items.type';
import { missingNow } from './missing-now';
import { tellHandedBack } from './tell-handed-back';
import { tellMissingKeys } from './tell-missing-keys';

const handOverUntilShown = (round: ReturnRound, items: readonly ItemKey[]): void => {
  for (const item of items) {
    const handed = handOver(item);
    if (handed !== 'refused') round.given.push(item);
    if (handed !== 'silent') return;
  }
};

const returnStep = (round: ReturnRound, plan: PhysicalPlan): boolean => {
  round.calmLooks = isCalm() ? round.calmLooks + 1 : 0;
  if (round.calmLooks < CALM_LOOKS) return false;
  const missing = missingNow(plan);
  if (missing === null) return false;
  round.most ??= missing.items.length;
  const left = round.most - round.given.length;
  if (missing.items.length === 0 || left <= 0) {
    tellHandedBack(round.given);
    tellMissingKeys(missing.keyDungeons);
    return true;
  }
  round.calmLooks = 0;
  handOverUntilShown(round, missing.items.slice(0, left));
  return false;
};

export { returnStep };
