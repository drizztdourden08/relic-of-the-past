/* @layer renderer-components @kind logic */
import type { TierOption } from '../InventoryEditor.type';

const isRemoval = (option: TierOption): boolean => option.value === 0 && option.sprite === null;

export { isRemoval };
