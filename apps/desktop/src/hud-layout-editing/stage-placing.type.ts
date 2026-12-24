/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';
import type { EditorSampleState } from './sample-state.type';
import type { HudMenuDrawing } from '@app/compounds/HudNodeRenderer';
import type { PlacedLayout } from '@app/views/HudLayoutView/HudLayoutView.type';
import type { MenuTrouble } from './menu-preview';

interface StageFocus { doc: HudLayout; selectedId: string | null }

interface StagePlacing {
  placed: PlacedLayout;
  sample: EditorSampleState;
  menu: HudMenuDrawing | undefined;
  trouble: MenuTrouble | null;
}

export type { StageFocus, StagePlacing };
