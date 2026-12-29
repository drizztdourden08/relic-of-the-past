/* @layer package @kind logic */
import { HIDE_LIMITS } from '../rules/hide-rules.constants';
import { isText } from './guards';

const readNames = (value: unknown): string[] | null => (
  Array.isArray(value) && value.length <= HIDE_LIMITS.players.max && value.every(isText) ? value : null
);

export { readNames };
