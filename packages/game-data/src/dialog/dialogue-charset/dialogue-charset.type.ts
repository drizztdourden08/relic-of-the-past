/* @layer shared-game @kind types */
interface ExtraGlyphSlot {
  char: string;
  slot: number;
  width: number;
}

interface LetterSlot {
  char: string;
  index: number;
  width: number;
}

interface ChoiceIndents {
  yes: string;
  no: string;
}

interface DialogueCharset {
  alphabet: readonly string[];
  widths: Uint8Array;
  extras: readonly ExtraGlyphSlot[];
  letters?: readonly LetterSlot[];
  choiceIndents?: ChoiceIndents;
}

export type { ChoiceIndents, DialogueCharset, ExtraGlyphSlot, LetterSlot };
