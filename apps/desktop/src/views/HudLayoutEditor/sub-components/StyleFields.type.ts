/* @layer renderer-components @kind types */
import type { HudBoxStyle } from '@rotp/hud';

interface StyleFieldsProps {
  boxStyle: HudBoxStyle;
  setStyle: (patch: HudBoxStyle) => void;
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

export type { StyleFieldsProps };
