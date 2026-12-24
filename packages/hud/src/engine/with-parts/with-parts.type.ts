/* @layer shared-hud @kind types */
import type { HudPart, HudPartSpec, HudInputValue } from '../../types/hud-part';

type GivenInputs = ReadonlyMap<string, HudInputValue>;

type Fields = Readonly<Record<string, unknown>>;

interface PartUse { kind: 'element'; id: string; element: HudPartSpec; [field: string]: unknown }

interface PartPass {
  parts: Readonly<Record<string, HudPart>>;
  open: readonly string[];
  budget: { uses: number };
}

export type { Fields, GivenInputs, PartPass, PartUse };
