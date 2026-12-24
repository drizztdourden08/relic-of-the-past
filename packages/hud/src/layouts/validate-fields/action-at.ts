/* @layer shared-hud @kind logic */
import { HUD_ACTIONS, actionOf, fieldNames } from '../../schema';
import { checkKeys, isRecord } from '../validate-box';
import type { FieldSite, FieldsReader } from './validate-fields.type';

const actionAt = (raw: unknown, site: FieldSite, read: FieldsReader): Record<string, unknown> | undefined => {
  const { path, ctx: { issues } } = site;
  if (!isRecord(raw)) { issues.push(`${path}: expected what the button does, { do }`); return undefined; }
  const action = actionOf(raw.do);
  if (!action) {
    issues.push(`${path}.do: expected one of ${HUD_ACTIONS.map((known) => known.do).join(', ')}, got ${JSON.stringify(raw.do)}`);
    return undefined;
  }
  checkKeys(raw, ['do', ...fieldNames(action.fields)], path, issues);
  return { do: action.do, ...read(raw, action.fields, site) };
};

export { actionAt };
