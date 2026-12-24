/* @layer shared-game @kind logic */
import { fillLines } from './fill-lines';
import type { ReceiptVoice } from './receipt-voice.type';

const fillLine = (
  templates: readonly string[], values: Readonly<Record<string, string>>, voice: ReceiptVoice,
): string => fillLines(templates, values, voice)[0] ?? '';

export { fillLine };
