/* @layer renderer-components @kind types */
import type { HudNode } from '@rotp/hud';
import type { FieldSurroundings } from './SchemaFields';

interface NodeFieldSectionProps extends FieldSurroundings {
  node: HudNode;
  onPatch: (patch: Partial<HudNode>) => void;
}

interface NodeFieldFormProps extends NodeFieldSectionProps {
  names: readonly (keyof HudNode)[];
}

export type { NodeFieldFormProps, NodeFieldSectionProps };
