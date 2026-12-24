/* @layer renderer-components @kind types */
import type { EditorSampleState } from './sample-state.type';
import type { HudMenuDrawing } from '@app/compounds/HudNodeRenderer';
import type { PlacedLayout } from '@app/views/HudLayoutView/HudLayoutView.type';
import type { MenuTrouble } from './menu-preview';

interface StagePlacing {
  placed: PlacedLayout;
  sample: EditorSampleState;
  menu: HudMenuDrawing | undefined;
  trouble: MenuTrouble | null;
}

export type { StagePlacing };
