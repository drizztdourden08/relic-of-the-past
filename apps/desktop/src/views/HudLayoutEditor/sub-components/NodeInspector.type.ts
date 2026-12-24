/* @layer renderer-components @kind types */
import type { DropIntent } from '@app/hud-layout-editing/drop-intent';
import type { PartNodeActions } from '@app/hud-layout-editing/part-tools';
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudLayout, HudNode, ReflowWarning } from '@rotp/hud';

interface NodeInspectorProps {
  node: HudNode | null;
  doc: HudLayout | null;
  drawn: HudLayout;
  parts: PartNodeActions;
  onPatch: (patch: Partial<HudNode>) => void;
  scope: Readonly<Record<string, number>>;
  glyphPacks: readonly GlyphPack[];
  selectedId: string | null;
  onSelectNode: (id: string) => void;
  onDrop: (ids: readonly string[], intent: DropIntent) => void;
  reflowWarnings: readonly ReflowWarning[];
}

type InspectorSectionKey =
  'identity' | 'placement' | 'layout' | 'sizeBox' | 'appearance' | 'content' | 'focus' | 'states' | 'data' | 'motion';

export type { InspectorSectionKey, NodeInspectorProps };
