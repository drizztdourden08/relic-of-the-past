/* @layer renderer-lib @kind constants */
import type { ButtonMapping, SnesButton } from '@rotp/game-data';

const NO_KEYS: ReadonlySet<string> = new Set<string>();

const NO_MAPPINGS: readonly ButtonMapping[] = [];

const ITEM_BUTTON: SnesButton = 'Y';

export { ITEM_BUTTON, NO_KEYS, NO_MAPPINGS };
