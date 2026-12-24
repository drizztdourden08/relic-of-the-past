/* @layer renderer-components @kind types */
import type { HudNode } from '@rotp/hud';
import type { PartNodeActions } from '@app/hud-layout-editing/part-tools';

interface PartActionsProps {
  node: HudNode;
  actions: PartNodeActions;
}

export type { PartActionsProps };
