/* @layer renderer-components @kind constants */
import type { ConversionFilter } from './ConversionTable.type';

const CONVERSION_FILTERS: readonly ConversionFilter[] = ['all', 'sure', 'check'];
const OPEN_FILTER: ConversionFilter = 'check';

export { CONVERSION_FILTERS, OPEN_FILTER };
