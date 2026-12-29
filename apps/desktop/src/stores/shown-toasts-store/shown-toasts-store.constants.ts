/* @layer renderer-stores @kind constants */
import type { ShownToastsStore } from './shown-toasts-store.type';

const NOTHING_SHOWN: ShownToastsStore = { checks: [], notices: [], shown: [] };

export { NOTHING_SHOWN };
