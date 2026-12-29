/* @layer shared-together @kind constants */
import { READ_BYTES, RULES } from './progress.constants';

const FLAG_PLACES: readonly number[] = RULES.filter(({ merge, last, group }) => merge === 'either' && last < READ_BYTES && group !== 'items')
  .flatMap(({ first, last }) => Array.from({ length: last - first + 1 }, (_, i) => first + i));

export { FLAG_PLACES };
