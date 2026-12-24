/* @layer renderer-components @kind types */
import type { ComponentType } from 'react';
import type { HudField } from '@rotp/hud';
import type { FieldBag } from '@app/hud-layout-editing/field-values';

interface FieldSurroundings {
  scope: Readonly<Record<string, number>>;
  insideRepeat?: boolean;
}

interface SchemaFieldsProps extends FieldSurroundings {
  fields: readonly HudField[];
  value: object;
  onPatch: (patch: FieldBag) => void;
}

interface FieldControlProps extends FieldSurroundings {
  field: HudField;
  label: string;
  hint?: string;
  value: unknown;
  siblings: FieldBag;
  onChange: (next: unknown) => void;
  Fields: ComponentType<SchemaFieldsProps>;
}

type FieldControl = ComponentType<FieldControlProps>;

export type { FieldControl, FieldControlProps, FieldSurroundings, SchemaFieldsProps };
