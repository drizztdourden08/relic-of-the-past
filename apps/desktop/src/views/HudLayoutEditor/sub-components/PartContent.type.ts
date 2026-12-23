/* @layer renderer-components @kind types */
import type { HudInputValue, HudPartInput, HudPartSpec } from '@rotp/hud';
import type { FieldSurroundings } from './SchemaFields';

interface PartContentProps extends FieldSurroundings {
  spec: HudPartSpec;
  onChange: (patch: Partial<HudPartSpec>) => void;
}

interface PartInputRowProps extends FieldSurroundings {
  name: string;
  input: HudPartInput;
  value: HudInputValue | undefined;
  onChange: (next: HudInputValue | undefined) => void;
}

export type { PartContentProps, PartInputRowProps };
