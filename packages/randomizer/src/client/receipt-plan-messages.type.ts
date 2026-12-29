/* @layer bridge-wasm @kind types */
import type { CapacityFamilyId } from '../world/capacity';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptCountOf } from '../receipt-text/receipt-counts';
import type { ReceiptVoice } from '../receipt-text/receipt-voice';
import type { ShownPlayerOf } from '../world/telepathic-hints';
import type { ForeignItemOf } from './foreign-item-line';
import type { PlanMinigameLines } from './minigame-session';
import type { PlanHintLine } from './hint-messages.type';
import type { PlanPondDemandLines } from './pond-demand-messages';

interface ReceiptTextSources {
  countOf: ReceiptCountOf;
  foreignItemOf?: ForeignItemOf;
  shownPlayerOf?: ShownPlayerOf;
  voice?: ReceiptVoice;
}

interface PlanFixedLine {
  family: CapacityFamilyId;
  fromRung: number;
  jump: number;
  index: number;
}

interface PlanPondLines {
  byPrice: ReadonlyMap<number, number>;
  byRefund: ReadonlyMap<number, number>;
  awardMore: number;
  awardLast: number;
  closed: number;
}

interface PlanWishPondLines {
  award: number;
  closed: number;
}

interface PlanReceiptTexts {
  lines: ReceiptLine[];
  indexByLocation: Map<string, number>;
  fallbackByLocation: Map<string, number>;
  rungIndexByFamily: Map<CapacityFamilyId, readonly number[]>;
  fixedLines: PlanFixedLine[];
  pondLines: PlanPondLines;
  wishPondLines: PlanWishPondLines;
  pondDemandLines: PlanPondDemandLines;
  minigameLines: PlanMinigameLines;
  hintLines: readonly PlanHintLine[];
}

export type { PlanFixedLine, PlanPondLines, PlanReceiptTexts, ReceiptTextSources };
