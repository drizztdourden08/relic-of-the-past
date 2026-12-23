/* @layer renderer-components @kind types */
import type { HudElementSpec } from '@rotp/hud';
import type { SlotValueFieldProps } from './SlotValueField.type';

type SlotSpec = Extract<HudElementSpec, { type: 'slot' }>;

interface SlotContentProps extends Pick<SlotValueFieldProps, 'glyphPacks' | 'scope' | 'insideRepeat'> {
  spec: SlotSpec;
  onChange: (patch: Partial<SlotSpec>) => void;
}

export type { SlotContentProps };
