/* @layer renderer-components @kind types */
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudLayout, HudNode, HudPart } from '@rotp/hud';

interface EditorToolbarProps {
  insert: (node: HudNode) => void;
  layouts: readonly HudLayout[];
  draftId: string;
  onStartFrom: (layout: HudLayout) => void;
  slotNumbers: readonly number[];
  glyphPacks: readonly GlyphPack[];
  targetLabel: string;
  parts?: Readonly<Record<string, HudPart>>;
}

export type { EditorToolbarProps };
