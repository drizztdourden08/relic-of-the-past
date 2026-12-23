/* @layer shared-game @kind logic */
import type { RefCasing, Token } from '../types';
import { BASE_FORM } from '../names/grammar/grammar.constants';
import { REF_RE } from './parse-tokens.constants';

type RefToken = Extract<Token, { t: 'ref' }>;

const parseRef = (inner: string): RefToken | null => {
  const [, key, form, casing] = REF_RE.exec(inner) ?? [];
  if (key === undefined) return null;
  return {
    t: 'ref',
    key,
    ...(form !== undefined && form !== BASE_FORM ? { form } : {}),
    ...(casing !== undefined ? { casing: casing as RefCasing } : {}),
  };
};

export { parseRef };
export type { RefToken };
