/* @layer renderer-components @kind logic */
import { createContext } from 'react';
import type { SlotHint } from '../InventoryEditor.type';

const SlotHintContext = createContext<SlotHint | null>(null);

export { SlotHintContext };
