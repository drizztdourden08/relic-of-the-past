/* @layer renderer-components @kind component */
import { use } from 'react';
import { wholeMark } from '@app/hud-layout-editing/part-edits';
import { PartSlotsContext, SlotNestedContext } from '@app/hud-layout-editing/part-slots';
import { BoundSlot } from './sub-components/BoundSlot';
import { OpenSlot } from './sub-components/OpenSlot';
import type { InputSlotProps } from './InputSlot.type';

const InputSlot = (props: InputSlotProps) => {
  const { keepInner = false, children, ...slot } = props;
  const slots = use(PartSlotsContext);
  const isNested = use(SlotNestedContext);
  const name = wholeMark(slot.value);

  if (!slots || isNested || slot.kinds.length === 0) return children;
  if (name !== null) return <BoundSlot {...slot} slots={slots} name={name} />;
  if (keepInner) return <OpenSlot {...slot} slots={slots}>{children}</OpenSlot>;
  return (
    <OpenSlot {...slot} slots={slots}>
      <SlotNestedContext.Provider value>{children}</SlotNestedContext.Provider>
    </OpenSlot>
  );
};

export { InputSlot };
