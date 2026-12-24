/* @layer renderer-components @kind types */
import type { HudEnterExitTransition } from '@rotp/hud';

interface EnterExitFieldProps {
  label: string;
  value: HudEnterExitTransition | undefined;
  onChange: (next: HudEnterExitTransition | undefined) => void;
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

export type { EnterExitFieldProps };
