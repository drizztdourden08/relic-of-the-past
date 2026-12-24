/* @layer renderer-components @kind types */
import type { Value } from '@rotp/hud';
import type { GlyphPack } from '@rotp/input-mapping';

interface SlotValueFieldProps {
  label: string;
  value: Value;
  onChange: (next: Value) => void;
  glyphPacks: readonly GlyphPack[];
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

export type { SlotValueFieldProps };
