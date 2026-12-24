/* @layer shared-game @kind logic */
import { ENGLISH_VOICE, fillLines } from '../receipt-voice';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';

const renderDelivered = (source: string, label: string, voice: ReceiptVoice = ENGLISH_VOICE): ReceiptLine =>
  fillLines(voice.texts.arrivals.delivered, { item: label, place: source }, voice);

export { renderDelivered };
