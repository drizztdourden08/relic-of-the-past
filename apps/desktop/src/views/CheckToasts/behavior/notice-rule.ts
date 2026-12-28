/* @layer renderer-components @kind logic */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { CAPTURE_OF_NUMBER, CAPTURE_OF_TEXT, COUNT, NAMED_TOKENS, PLACEHOLDER } from './notice-rule.constants';
import type { NoticeRule } from './localize-notice.type';

const literal = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);

const patternPart = (part: string): string => {
  const name = PLACEHOLDER.test(part) ? part.slice(1, -1) : undefined;
  if (name === undefined || NAMED_TOKENS.includes(name)) return literal(part);
  return `(?<${name}>${name === COUNT ? CAPTURE_OF_NUMBER : CAPTURE_OF_TEXT})`;
};

const noticeRule = (template: string, key: MessageKey): NoticeRule => ({
  pattern: new RegExp(`^${template.split(PLACEHOLDER).map(patternPart).join('')}$`),
  key,
});

export { noticeRule };
