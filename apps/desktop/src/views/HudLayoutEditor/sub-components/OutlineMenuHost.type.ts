/* @layer renderer-components @kind types */
import type { NodeMarks } from '@app/hud-layout-editing/node-marks';
import type { StepDirection } from '@app/hud-layout-editing/step-intent';
import type { HudLayout } from '@rotp/hud';

interface OutlineMenuActions {
  onStep: (id: string, direction: StepDirection) => void;
  onDuplicate?: (id: string) => void;
  onRemove: (id: string) => void;
}

interface OutlineMenuHostProps {
  doc: HudLayout;
  menuId: string | null;
  anchor: HTMLElement | null;
  marks: NodeMarks;
  actions: OutlineMenuActions;
  onClose: () => void;
}

export type { OutlineMenuActions, OutlineMenuHostProps };
