/* @layer renderer-components @kind types */
import type { ScreenRow } from '@app/hud-layout-editing/layout-screens';
import type { MenuGroup } from '@drizztdourden08/tessera/composites';
import type { HudLayoutEditorState } from '../HudLayoutEditor.type';

interface ScreensPanelProps { editor: HudLayoutEditorState }

interface ScreenRowItemProps {
  row: ScreenRow;
  isOpen: boolean;
  groups: readonly MenuGroup[];
  onOpen: () => void;
}

export type { ScreenRowItemProps, ScreensPanelProps };
