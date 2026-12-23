/* @layer renderer-components @kind types */
import type { HudNode } from '@rotp/hud';
import type { FieldSurroundings } from './SchemaFields';

interface NodeFieldFormProps extends FieldSurroundings {
  node: HudNode;
  onPatch: (patch: Partial<HudNode>) => void;
  names: readonly (keyof HudNode)[];
}

interface HintedFieldsProps extends NodeFieldFormProps {
  hint: string;
}

export type { HintedFieldsProps, NodeFieldFormProps };
