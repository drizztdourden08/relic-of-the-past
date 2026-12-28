/* @layer renderer-components @kind types */
import type { ComponentType } from 'react';
import type { HudTableName } from '@rotp/hud';
import type { FieldBag } from '@app/hud-layout-editing/field-values';
import type { FieldSurroundings, SchemaFieldsProps } from '../SchemaFields.type';

interface EntryRowProps extends FieldSurroundings {
  table: HudTableName;
  entry: FieldBag;
  index: number;
  count: number;
  onChange: (patch: FieldBag) => void;
  onMove: (to: number) => void;
  onRemove?: () => void;
  Fields: ComponentType<SchemaFieldsProps>;
}

export type { EntryRowProps };
