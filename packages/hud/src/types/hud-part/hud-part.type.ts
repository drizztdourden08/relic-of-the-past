/* @layer shared-types @kind types */
type HudInputKind =
  | 'value' | 'expression' | 'text' | 'picture' | 'color' | 'press' | 'list' | 'element' | 'setting';

type HudInputValue = string | number | boolean | null | HudInputValue[] | { [field: string]: HudInputValue };

interface HudPartInput { kind: HudInputKind; default?: HudInputValue }

interface HudPartTree { kind: 'container' | 'element'; id: string; [field: string]: unknown }

interface HudPart { inputs?: Record<string, HudPartInput>; node: HudPartTree }

interface HudPartSpec { type: 'part'; name: string; with?: Record<string, HudInputValue> }

export type { HudInputKind, HudInputValue, HudPart, HudPartInput, HudPartSpec, HudPartTree };
