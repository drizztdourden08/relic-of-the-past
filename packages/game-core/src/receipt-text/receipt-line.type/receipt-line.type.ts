/* @layer shared-game @kind types */

type PlainReceiptLine = string | readonly string[];

interface ChoiceReceiptLine {
  readonly ask: PlainReceiptLine;
  readonly prompt?: PlainReceiptLine;
  readonly yes: string;
  readonly no: string;
}

interface PageReceiptLine {
  readonly page: PlainReceiptLine;
}

type SpeechStyle = 'maiden' | 'telepathy' | 'tile' | 'fortune';

interface SpeechReceiptLine {
  readonly speech: readonly PlainReceiptLine[];
  readonly style?: SpeechStyle;
}

type ReceiptLine = PlainReceiptLine | ChoiceReceiptLine | PageReceiptLine | SpeechReceiptLine;

export type { ChoiceReceiptLine, PageReceiptLine, PlainReceiptLine, ReceiptLine, SpeechReceiptLine, SpeechStyle };
