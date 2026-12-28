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
  const flagAt = (name: 'repeat' | 'cut'): boolean | undefined => {
    const { [name]: flag } = value;
    if (flag === undefined || typeof flag === 'boolean') return flag;
    issues.push({ path: `${path}.${name}`, message: ISSUE.trueFalse() });
    return undefined;
  };
  const file = artFileAt(value.file, `${path}.file`, issues);
  const zoom = zoomAt(value.zoom, `${path}.zoom`, issues, context);
  const [repeat, cut] = [flagAt('repeat'), flagAt('cut')];
  if (!file) return undefined;
  return {
    file, ...(zoom !== undefined ? { zoom } : {}), ...(repeat !== undefined ? { repeat } : {}), ...(cut !== undefined ? { cut } : {}),
  };
};

export { stretchedAt };
