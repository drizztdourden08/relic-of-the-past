/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { HudInputKind, HudInputValue } from '@rotp/hud';
import type { PartSlots } from '@app/hud-layout-editing/part-slots';

interface InputSlotProps {
  kinds: readonly HudInputKind[];
  label: string;
  value: unknown;
  onChange: (next: HudInputValue, kind: HudInputKind) => void;
  accepts?: (sample: unknown) => boolean;
  keepInner?: boolean;
  children: ReactNode;
}

interface SlotViewProps extends Omit<InputSlotProps, 'keepInner'> { slots: PartSlots }

interface BoundSlotProps extends Omit<SlotViewProps, 'children'> { name: string }

export type { BoundSlotProps, InputSlotProps, SlotViewProps };
