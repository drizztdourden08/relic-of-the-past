/* @layer bridge-wasm @kind logic */
import { itemKeyName } from '../world/display-names/item-key-name';
import { RANDOMIZER_RECEIPT_MSG } from '@rotp/asset-extraction';
import { classifyReceiptItem } from '../receipt-text/receipt-item-class';
import { locationTextOf } from '../receipt-text/location-text';
import { renderReceiptMessage } from '../receipt-text/render-receipt-message';
import { capacityRungLinesOf } from '../receipt-text/capacity-rung-lines';
import { capacityFixedLinesOf } from '../receipt-text/capacity-fixed-lines';
import { pondLinesOf } from '../receipt-text/pond-lines';
import { isGiverLocation } from '../world/location-record';
import { pondPlanOf } from '../world/pond/pond-plan';
import { isForeignItem } from '../archipelago/foreign-item';
import { wishPondLinesOf } from './wish-pond-lines';
import { foreignItemLine } from './foreign-item-line';
import { appendGiverLines } from './giver-messages';
import { appendGuideLines } from './guide-messages';
import { appendHintLines } from './hint-messages';
import { appendMazeLines } from './maze-messages';
import { appendBeginLines, appendMinigameLines } from './minigame-session';
import { appendPondDemandLines } from './pond-demand-messages';
import { NO_POND_LINES } from './receipt-plan-messages.constants';
import type { Placement } from '../world/fill/placement.type';
import type { CapacityFamilyId } from '../world/capacity';
import type { ReceiptLine } from '@rotp/game-core';
import { appendGoalLines } from './goal-messages';
import type { PhysicalPlan, PlanEntry } from './physical-plan.type';
import type { ReceiptVoice } from '../receipt-text/receipt-voice';
import type { PlanFixedLine, PlanPondLines, PlanReceiptTexts, ReceiptTextSources } from './receipt-plan-messages.type';

const appendPondLines = (placement: Placement, lines: ReceiptLine[], voice?: ReceiptVoice): PlanPondLines => {
  const coreArmedPond = placement.stats.ponds.capacity;
  if (coreArmedPond.mode === 'capacity') return NO_POND_LINES;
  const { prices, refunds, lines: pondLines } = pondLinesOf(pondPlanOf(coreArmedPond), voice);
  const base = lines.length;
  const end = base + pondLines.length;
  lines.push(...pondLines);
  return {
    byPrice: new Map(prices.map((price, offset) => [price, base + offset])),
    byRefund: new Map(refunds.map((refund, offset) => [refund, base + prices.length + offset])),
    awardMore: end - 3,
    awardLast: end - 2,
    closed: end - 1,
  };
};

const fallbackClassId = (entry: PlanEntry): number => {
  if (entry.planClass === 'deliver') return RANDOMIZER_RECEIPT_MSG.delivered;
  const itemClass = classifyReceiptItem(entry.item);
  if (itemClass.kind === 'progressive') return RANDOMIZER_RECEIPT_MSG.progressive;
  if (itemClass.kind === 'dungeon-item') return RANDOMIZER_RECEIPT_MSG.dungeonItem;
  return RANDOMIZER_RECEIPT_MSG.generic;
};

const entryLine = (entry: PlanEntry, { countOf, foreignItemOf, voice }: ReceiptTextSources): ReceiptLine =>
  (isForeignItem(entry.item) ? foreignItemLine(foreignItemOf?.(entry.location), voice) : renderReceiptMessage({
    kind: entry.planClass === 'deliver' ? 'delivered' : 'physical',
    itemName: itemKeyName(entry.item),
    locationName: locationTextOf(entry.location, voice),
    fromGiver: isGiverLocation(entry.location),
    count: countOf(entry.location),
    voice,
  }));

const buildPlanReceiptTexts = (
  plan: PhysicalPlan, placement: Placement, sources: ReceiptTextSources,
): PlanReceiptTexts => {
  const { voice } = sources;
  const lines: ReceiptLine[] = [];
  const indexByLocation = new Map<string, number>();
  const fallbackByLocation = new Map<string, number>();
  const rungIndexByFamily = new Map<CapacityFamilyId, readonly number[]>();
  const fixedLines: PlanFixedLine[] = [];
  for (const entry of plan.entries) {
    if (entry.planClass === 'vanilla-locked') continue;
    const line = entryLine(entry, sources);
    indexByLocation.set(entry.location, lines.length);
    fallbackByLocation.set(entry.location, fallbackClassId(entry));
    lines.push(line);
  }
  const profile = placement.stats.capacity;
  if (placement.stats.capacityProgressive) {
    for (const { family, lines: rungLines } of capacityRungLinesOf(profile, voice)) {
      rungIndexByFamily.set(family, rungLines.map((_, offset) => lines.length + offset));
      lines.push(...rungLines);
    }
  } else {
    for (const { family, fromRung, jump, line } of capacityFixedLinesOf(profile, voice)) {
      fixedLines.push({ family, fromRung, jump, index: lines.length });
      lines.push(line);
    }
  }
  const pondLines = appendPondLines(placement, lines, voice);
  const wishLines = wishPondLinesOf(placement, voice);
  const wishPondLines = wishLines.length === 0 ? { award: -1, closed: -1 } : { award: lines.length, closed: lines.length + 1 };
  lines.push(...wishLines);
  const pondDemandLines = appendPondDemandLines(placement, lines, voice);
  const minigameLines = appendMinigameLines(placement, lines, voice);
  return {
    lines, indexByLocation, fallbackByLocation, rungIndexByFamily, fixedLines, pondLines, wishPondLines, pondDemandLines, minigameLines,
    hintLines: [
      ...appendHintLines(placement, lines, sources), ...appendGiverLines(placement, lines, sources),
      ...appendGuideLines(placement, lines, sources), ...appendMazeLines(placement, lines, sources),
      ...appendBeginLines(placement, lines, voice), ...appendGoalLines(placement, lines, sources),
    ],
  };
};

export { buildPlanReceiptTexts };
