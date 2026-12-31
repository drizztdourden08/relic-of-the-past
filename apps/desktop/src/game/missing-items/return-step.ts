/* @layer bridge-wasm @kind logic */
import type { ItemKey, PhysicalPlan } from '@rotp/randomizer';
import { setSeedTableActive } from '../item-power';
import { arrivedOf } from './arrived-of';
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

const openHands = (round: ReturnRound): void => {
  setSeedTableActive('handed-back', true);
  round.isOpen = true;
  round.calmLooks = CALM_LOOKS - 1;
};

const returnStep = (round: ReturnRound, plan: PhysicalPlan): boolean => {
  round.calmLooks = isCalm() ? round.calmLooks + 1 : 0;
  if (round.calmLooks < CALM_LOOKS) return false;
  const missing = missingNow(plan);
  if (missing === null) return false;
  round.most ??= missing.items.length;
  const left = round.most - round.given.length;
  if (missing.items.length === 0 || left <= 0) {
    tellHandedBack(arrivedOf(round.given, missing.items));
    tellMissingKeys(missing.keyDungeons);
    return true;
  }
  if (!round.isOpen) {
    openHands(round);
    return false;
  }
  round.calmLooks = 0;
  handOverUntilShown(round, missing.items.slice(0, left));
  return false;
};

export { returnStep };
