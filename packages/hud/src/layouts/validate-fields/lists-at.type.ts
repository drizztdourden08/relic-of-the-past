/* @layer shared-hud @kind types */
import type { FieldSite } from './validate-fields.type';

type ListReader = (raw: unknown, site: FieldSite) => unknown;

export type { ListReader };
