/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';

interface HudLayoutPickerProps {
  value: string;
  layouts: readonly HudLayout[];
  disabled?: boolean;
  label: string;
  onChange: (layoutId: string) => void;
}

export type { HudLayoutPickerProps };
