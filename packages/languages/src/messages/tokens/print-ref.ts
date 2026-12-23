/* @layer shared-game @kind logic */
import { BASE_FORM } from '../names/grammar/grammar.constants';
import type { RefToken } from './parse-ref.type';

const printRef = (token: RefToken): string => {
  const { key, form, casing } = token;
  if (casing !== undefined) return `[@${key}:${form ?? BASE_FORM}:${casing}]`;
  return form === undefined || form === BASE_FORM ? `[@${key}]` : `[@${key}:${form}]`;
};

export { printRef };
