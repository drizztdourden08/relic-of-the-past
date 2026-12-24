/* @layer shared-hud @kind logic */
import type { BasedOn } from '@rotp/game-data';
import { ISSUE } from './issue-texts';
import { CREDIT_KEYS, MAX_CREDIT_CHARS } from './validate-layout.constants';
import { checkKeys, isRecord } from './validate-box';
import type { Issues } from './validate-box';

const validateCredit = (value: unknown, errors: Issues): BasedOn | null => {
  if (!isRecord(value)) {
    errors.push({ path: 'layout.credit', message: ISSUE.text('credit') });
    return null;
  }
  checkKeys(value, CREDIT_KEYS, 'layout.credit', errors);
  const textAt = (key: (typeof CREDIT_KEYS)[number]): string => {
    const text = value[key];
    if (typeof text === 'string' && text.length <= MAX_CREDIT_CHARS) return text;
    errors.push({ path: `layout.credit.${key}`, message: ISSUE.creditTooLong(MAX_CREDIT_CHARS) });
    return '';
  };
  return {
    itemId: textAt('itemId'), name: textAt('name'), author: textAt('author'), license: textAt('license'), semver: textAt('semver'),
  };
};

export { validateCredit };
