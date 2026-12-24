/* @layer renderer-components @kind types */
import type { HudAlignSelf } from '@rotp/hud';

interface AlignSelfFieldProps {
  label: string;
  placeholder: string;
  value: HudAlignSelf | undefined;
  onChange: (next: HudAlignSelf | undefined) => void;
}

export type { AlignSelfFieldProps };
