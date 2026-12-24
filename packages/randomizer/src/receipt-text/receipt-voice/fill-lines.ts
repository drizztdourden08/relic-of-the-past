/* @layer shared-game @kind logic */
import { drawableLines } from './drawable-lines';
import { fillText } from './fill-text';
import type { ReceiptVoice } from './receipt-voice.type';

const fillLines = (
  templates: readonly string[], values: Readonly<Record<string, string>>, voice: ReceiptVoice,
): readonly string[] => drawableLines(templates.map((template) => fillText(template, values)), voice);

export { fillLines };
