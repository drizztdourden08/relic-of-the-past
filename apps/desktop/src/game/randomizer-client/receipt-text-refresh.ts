/* @layer bridge-wasm @kind logic */
import type { LocationKey, Placement, PhysicalPlan, ReceiptTextSources, SessionReceiptTexts } from '@rotp/randomizer';
import { receiptCountsOf, receiptLineKey, isForeignItem, completedLocationKeys, buildPlanReceiptTexts, lockedDropsOf, pondDemandLineKey } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { setSessionReceiptMessages } from '../session-dialogue';
import { piecesNeededOf } from '../seed-goal';
import { getCompletedChecks } from '../tracker';
import { followCounts } from './follow-counts';
import { minigameMessagesOf } from './minigame-messages-of';
import { firedLocations } from './override-fire-registry';
import { giftsInSave } from './server-gifts';
import { itemAt } from '@app/checked-access';

const completedKeys = (): Set<LocationKey> => completedLocationKeys(getCompletedChecks(), firedLocations());

const ownLocations = (placement: Placement): Placement['locations'] =>
  Object.fromEntries(Object.entries(placement.locations).filter(([, item]) => !isForeignItem(item)));

const countsOf = (placement: Placement): ReceiptTextSources['countOf'] => {
  const { stats, ownItems, goal } = placement;
  return receiptCountsOf({
    locations: ownLocations(placement), silentDrops: lockedDropsOf(stats.keyDropShuffle, new Set(stats.keptLocations)),
    completed: completedKeys(), ownItems, gifts: giftsInSave(), triforceRequired: piecesNeededOf(goal),
  });
};

const startSessionReceiptTexts = (
  plan: PhysicalPlan, placement: Placement, tag: string, sources: Omit<ReceiptTextSources, 'countOf'>,
): SessionReceiptTexts => {
  const textsNow = () => buildPlanReceiptTexts(plan, placement, { ...sources, countOf: countsOf(placement) });
  const first = textsNow();
  const messageIds = setSessionReceiptMessages(first.lines);
  let lastKeys = first.lines.map(receiptLineKey);

  const refresh = (): void => {
    if (messageIds === null) return;
    const next = textsNow();
    const keys = next.lines.map(receiptLineKey);
    const changed = keys.filter((key, i) => key !== lastKeys[i]).length;
    if (changed === 0) return;
    lastKeys = keys;
    if (setSessionReceiptMessages(next.lines) === null) {
      log.randomizer(`${tag} Receipt text: refresh refused, the previous lines stand`, 'warn');
      return;
    }
    log.randomizer(`${tag} Receipt text: ${changed} line(s) re-composed`);
  };
  const stop = followCounts(refresh);

  const idAt = (index: number | undefined): number | undefined =>
    (messageIds !== null && index !== undefined ? messageIds[index] : undefined);
  const idOrNative = (index: number): number => (index >= 0 ? (idAt(index) ?? -1) : -1);
  return {
    composed: messageIds !== null,
    messageIdOf: (location) =>
      idAt(first.indexByLocation.get(location)) ?? first.fallbackByLocation.get(location) ?? -1,
    rungMessageIdOf: (family) =>
      (messageIds === null ? undefined : first.rungIndexByFamily.get(family)?.map((index) => itemAt(messageIds, index))),
    fixedLineMessages: messageIds === null ? [] : first.fixedLines.map(({ family, fromRung, jump, index }) =>
      ({ family, fromRung, jump, messageId: itemAt(messageIds, index) })),
    pondMessages: {
      priceMessageOf: (price) => idAt(first.pondLines.byPrice.get(price)) ?? -1,
      refundMessageOf: (refund) => idAt(first.pondLines.byRefund.get(refund)) ?? -1,
      awardMoreMessageId: idOrNative(first.pondLines.awardMore),
      awardLastMessageId: idOrNative(first.pondLines.awardLast),
      closedMessageId: idOrNative(first.pondLines.closed),
    },
    wishPondMessages: {
      awardMessageId: idOrNative(first.wishPondLines.award),
      closedMessageId: idOrNative(first.wishPondLines.closed),
    },
    pondDemandMessagesOf: (pond, rung) => {
      const at = first.pondDemandLines.get(pondDemandLineKey(pond, rung));
      const idOf = (index: number | undefined): number => (index !== undefined ? idOrNative(index) : -1);
      return { askMessageId: idOf(at?.ask), refuseMessageId: idOf(at?.refuse), awardMessageId: idOf(at?.award) };
    },
    minigamePriceMessagesOf: minigameMessagesOf(first.minigameLines, idOrNative),
    hintMessages: messageIds === null ? [] : first.hintLines.map(({ vanillaId, index, room, tells }) =>
      ({ vanillaId, messageId: itemAt(messageIds, index), room, tells })),
    stop,
  };
};

export { startSessionReceiptTexts };
