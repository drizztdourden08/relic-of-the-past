/* @layer renderer-components @kind logic */
import type { ConversionItem } from '../ConversionTable.type';

const itemKey = (item: ConversionItem): string => item.id;

export { itemKey };
