/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { useHudLayoutEditor } from '@app/hud-layout-editing/useHudLayoutEditor';
import type { HudLayout } from '@rotp/hud';

interface HudLayoutEditorProps {
  layoutId?: string;
  onCommitted?: (layout: HudLayout) => void;
}

interface EditorGround {
  file: string;
  label: Text;
}

type HudLayoutEditorState = ReturnType<typeof useHudLayoutEditor>;

export type { EditorGround, HudLayoutEditorProps, HudLayoutEditorState };
