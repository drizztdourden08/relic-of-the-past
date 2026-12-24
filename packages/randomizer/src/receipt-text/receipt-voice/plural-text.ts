/* @layer shared-game @kind logic */
import { fillText } from './fill-text';
import type { PluralForms } from '../receipt-texts/receipt-texts.type';
import type { ReceiptVoice } from './receipt-voice.type';

const pluralText = (forms: PluralForms, count: number, voice: ReceiptVoice): string => {
  const category = new Intl.PluralRules(voice.language).select(count);
  const template = forms[category as keyof PluralForms] ?? forms.other;
  return fillText(template, { count: String(count) });
};

export { pluralText };
