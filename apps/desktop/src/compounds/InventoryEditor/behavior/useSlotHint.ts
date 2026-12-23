/* @layer renderer-components @kind hook */
import { useContext, useMemo } from 'react';
import type { MouseEvent } from 'react';
import type { HintKind } from '../InventoryEditor.type';
import { SlotHintContext } from './slot-hint-context';

const useSlotHint = (title: string, kind: HintKind) => {
  const hint = useContext(SlotHintContext);
  return useMemo(() => ({
    nativeTitle: hint ? undefined : title,
    onMouseEnter: (e: MouseEvent) => hint?.show(title, kind, e),
    onMouseMove: (e: MouseEvent) => hint?.move(e),
    onMouseLeave: () => hint?.hide(),
  }), [hint, title, kind]);
};

export { useSlotHint };
