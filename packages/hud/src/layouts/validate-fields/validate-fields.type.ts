/* @layer shared-hud @kind types */
import type { HudField, HudFieldType } from '../../schema';
import type { NodeContext } from '../node-context.type';

interface FieldSite { path: string; ctx: NodeContext }

type FieldReader = (raw: unknown, field: HudField, site: FieldSite) => unknown;

type NestedFieldType = 'action' | 'object' | 'objects' | 'lists' |'root' | 'custom';

type FlatFieldType = Exclude<HudFieldType, NestedFieldType>;

type FieldsReader = (
  value: Record<string, unknown>, fields: readonly HudField[], site: FieldSite,
) => Record<string, unknown>;

export type { FieldReader, FieldSite, FieldsReader, FlatFieldType };
