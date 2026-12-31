/* @layer shared-game @kind logic */
import { CARTRIDGE_ITEM_FILES } from './cartridge-item-files.constants';

const cartridgeItemFileOf = (sprite: string): string | null => CARTRIDGE_ITEM_FILES[sprite] ?? null;

export { cartridgeItemFileOf };
