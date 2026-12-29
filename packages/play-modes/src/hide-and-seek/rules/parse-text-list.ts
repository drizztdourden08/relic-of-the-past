/* @layer package @kind logic */
import { HIDE_LIMITS } from './hide-rules.constants';
import type { Limit, Refuse } from './refusal.type';
import { listAt, refuseTwice } from './rule-readers';

const parseTextList = (value: unknown, field: string, limit: Limit, refuse: Refuse): string[] => {
  const { min, max } = HIDE_LIMITS.textLength;
  const texts = listAt(value, field, limit, refuse).filter((text): text is string => {
    const isText = typeof text === 'string' && text.length >= min && text.length <= max;
    if (!isText) refuse(field, 'wrong-type', HIDE_LIMITS.textLength);
    return isText;
  });
  refuseTwice(texts, field, refuse);
  return texts;
};

export { parseTextList };
