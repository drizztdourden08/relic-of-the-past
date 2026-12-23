/* @layer shared-game @kind constants */
import { ENGLISH_TEXTS } from '../receipt-texts/english-texts.constants';
import type { ReceiptVoice } from './receipt-voice.type';

const ENGLISH_VOICE: ReceiptVoice = { language: 'en', texts: ENGLISH_TEXTS };

export { ENGLISH_VOICE };
