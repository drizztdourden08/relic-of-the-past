/* @layer renderer-app @kind constants */
import { RECORD_CATALOGS } from './record-text.constants';

const ITEM_IDS: readonly string[] = Object.keys(RECORD_CATALOGS.item.table).map((slot) => slot.replace(/\.name$/, ''));

export { ITEM_IDS };
