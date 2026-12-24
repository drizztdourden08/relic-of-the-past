/* @layer renderer-components @kind logic */
import { localizeLine } from './localize-line';
import type { NoticeRule, ResolveText } from './localize-notice.type';

const SENTENCE_BREAK = /(?<=\.) (?=[A-Z])/;

const localizeSentences = (line: string, rules: readonly NoticeRule[], text: ResolveText): string | undefined => {
  const sentences = line.split(SENTENCE_BREAK);
  const localized = sentences.map((sentence) => localizeLine(sentence, rules, text));
  if (localized.every((sentence) => sentence !== undefined)) return localized.join(' ');
  const whole = localizeLine(line, rules, text);
  if (whole !== undefined || localized.every((sentence) => sentence === undefined)) return whole;
  return localized.map((sentence, index) => sentence ?? sentences[index]).join(' ');
};

export { localizeSentences };
