/* @layer bridge-wasm @kind logic */
import { drawableLines, ENGLISH_VOICE } from '../receipt-text/receipt-voice';
import { WISH_POND_WATERS } from './wish-pond-rung-keys.constants';
import type { Placement } from '../world/fill/placement.type';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-text/receipt-voice';

const anyWishPondPlanned = (placement: Placement): boolean => {
  const profiles = placement.stats.ponds;
  return WISH_POND_WATERS.some(({ instance }) => profiles[instance.id].mode !== 'capacity');
};

const wishPondLinesOf = (placement: Placement, voice: ReceiptVoice = ENGLISH_VOICE): readonly ReceiptLine[] => {
  const { wishAward, wishClosed } = voice.texts.pond;
  return anyWishPondPlanned(placement) ? [drawableLines(wishAward, voice), drawableLines(wishClosed, voice)] : [];
};

export { wishPondLinesOf };
