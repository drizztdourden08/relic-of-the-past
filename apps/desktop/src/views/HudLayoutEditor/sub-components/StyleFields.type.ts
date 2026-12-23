/* @layer renderer-components @kind types */
import type { HudBoxStyle } from '@rotp/hud';

interface StyleFieldsProps {
  style: HudBoxStyle;
  setStyle: (patch: HudBoxStyle) => void;
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

export type { StyleFieldsProps };
