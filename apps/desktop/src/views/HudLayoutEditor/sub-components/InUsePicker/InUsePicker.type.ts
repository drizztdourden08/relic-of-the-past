/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';
import type { LayoutInUse } from '@app/hud-layout-editing/editor-schemes.type';

interface InUsePickerProps {
  inUse: LayoutInUse;
  layouts: readonly HudLayout[];
}

export type { InUsePickerProps };
