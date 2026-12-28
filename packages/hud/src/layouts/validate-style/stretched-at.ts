/* @layer shared-hud @kind logic */
import { HUD_TABLES, fieldNames } from '../../schema';
import { ISSUE } from '../issue-texts';
import { artFileAt, checkKeys, isRecord } from '../validate-box';
import { zoomAt } from './zoom-at';
import type { HudStretched } from '../../types/hud-style';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const stretchedAt = (value: unknown, path: string, issues: Issues, context: ValueContext): HudStretched | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ file, zoom?, repeat?, cut? }') }); return undefined; }
  checkKeys(value, fieldNames(HUD_TABLES.stretched), path, issues);
  const flagAt = (name: 'repeat' | 'cut'): Partial<HudStretched> => {
    const { [name]: flag } = value;
    if (flag !== undefined && typeof flag !== 'boolean') issues.push({ path: `${path}.${name}`, message: ISSUE.trueFalse() });
    return typeof flag === 'boolean' ? { [name]: flag } : {};
  };
  const file = artFileAt(value.file, `${path}.file`, issues);
  const zoom = zoomAt(value.zoom, `${path}.zoom`, issues, context);
  const flags = { ...flagAt('repeat'), ...flagAt('cut') };
  return file ? { file, ...(zoom !== undefined ? { zoom } : {}), ...flags } : undefined;
};

export { stretchedAt };
