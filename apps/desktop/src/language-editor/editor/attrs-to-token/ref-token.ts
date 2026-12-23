/* @layer renderer-components @kind logic */
import type { Token } from '@rotp/languages';
import { stringOf } from './string-of';

const casingOf = (value: unknown): 'upper' | 'title' | undefined => (
  value === 'upper' || value === 'title' ? value : undefined
);

const refToken = (attrs: Record<string, unknown>): Token => {
  const form = stringOf(attrs.form);
  const casing = casingOf(attrs.casing);
  return {
    t: 'ref',
    key: stringOf(attrs.key),
    ...(form.length > 0 ? { form } : {}),
    ...(casing === undefined ? {} : { casing }),
  };
};

export { refToken };
