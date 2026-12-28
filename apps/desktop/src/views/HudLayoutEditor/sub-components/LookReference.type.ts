/* @layer renderer-components @kind types */
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudNode } from '@rotp/hud';

interface LookReferenceProps {
  label: string;
  look: HudNode;
  glyphPacks: readonly GlyphPack[];
  onSelectNode: (id: string) => void;
}

export type { LookReferenceProps };
