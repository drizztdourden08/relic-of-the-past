/* @layer renderer-components @kind constants */
import { createContext } from 'react';
import type { PartSlots } from './part-slots.type';

const PartSlotsContext = createContext<PartSlots | null>(null);
const SlotNestedContext = createContext(false);

export { PartSlotsContext, SlotNestedContext };
