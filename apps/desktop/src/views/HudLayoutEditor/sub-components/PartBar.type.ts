/* @layer renderer-components @kind types */
import type { OpenPart } from '@app/hud-layout-editing/part-view';
import type { HudLayoutEditorState } from '../HudLayoutEditor.type';

interface PartPanelProps {
  editor: HudLayoutEditorState;
  opened: OpenPart;
}

export type { PartPanelProps };
