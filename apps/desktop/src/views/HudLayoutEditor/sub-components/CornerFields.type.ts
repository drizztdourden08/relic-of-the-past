/* @layer renderer-components @kind types */
import type { HudBoxStyle } from '@rotp/hud';

interface CornerFieldsProps {
  corner: HudBoxStyle['corner'];
  onChange: (next: HudBoxStyle['corner']) => void;
}

export type { CornerFieldsProps };
