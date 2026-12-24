/* @layer renderer-components @kind types */
import type { HudInputValue, HudPartInput, HudPartSpec } from '@rotp/hud';
import type { FieldSurroundings } from './SchemaFields';

interface PartContentProps extends FieldSurroundings {
  spec: HudPartSpec;
  onChange: (patch: Partial<HudPartSpec>) => void;
}

interface PartValueFieldProps extends FieldSurroundings {
  name: string;
  input: HudPartInput;
  label: string;
  value: HudInputValue | undefined;
  onChange: (next: HudInputValue | undefined) => void;
}

type PartInputRowProps = Omit<PartValueFieldProps, 'label'>;

export type { PartContentProps, PartInputRowProps, PartValueFieldProps };
