/* @layer shared-hud @kind logic */
import { HUD_ACTIONS, actionOf, fieldNames } from '../../schema';
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord } from '../validate-box';
import type { FieldSite, FieldsReader } from './validate-fields.type';

const actionAt = (raw: unknown, site: FieldSite, read: FieldsReader): Record<string, unknown> | undefined => {
  const { path, ctx: { issues } } = site;
  if (!isRecord(raw)) { issues.push({ path, message: ISSUE.shape('{ do }') }); return undefined; }
  const action = actionOf(raw.do);
  if (!action) {
    issues.push({ path: `${path}.do`, message: ISSUE.oneOfGot(HUD_ACTIONS.map((known) => known.do), raw.do) });
    return undefined;
  }
  checkKeys(raw, ['do', ...fieldNames(action.fields)], path, issues);
  return { do: action.do, ...read(raw, action.fields, site) };
};

export { actionAt };
