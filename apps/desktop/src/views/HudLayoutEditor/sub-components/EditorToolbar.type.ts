/* @layer renderer-components @kind types */
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudLayout, HudNode } from '@rotp/hud';

interface EditorToolbarProps {
  insert: (node: HudNode) => void;
  layouts: readonly HudLayout[];
  draftId: string;
  onStartFrom: (layout: HudLayout) => void;
  slotNumbers: readonly number[];
  glyphPacks: readonly GlyphPack[];
  targetLabel: string;
  parts?: HudLayout['parts'];
  openPart?: string | null;
  inMenu: boolean;
}

export type { EditorToolbarProps };
