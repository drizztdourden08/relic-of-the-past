/* @layer packages @kind logic */
import { tableText } from '../table-text';
import { LIMITS } from './limits-text.constants';

const limitsText = (): string => tableText(['What', 'Limit'], [...LIMITS.values()].map(([about, limit]) => [about, limit]));

export { limitsText };
