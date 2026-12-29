/* @layer shared-hud @kind logic */
import { HUD_TABLES, fieldNames } from '../schema';
import { ISSUE } from './issue-texts';
import { checkKeys, isRecord } from './validate-box';
import { readFields } from './validate-fields';
import type { HudShapePictures } from '../types/hud-shape';
import type { FieldSite } from './validate-fields';

const shapePicturesAt = (value: unknown, site: FieldSite): HudShapePictures | undefined => {
  if (value === undefined) return undefined;
  const { path, ctx: { issues } } = site;
  const fields = HUD_TABLES['shape-pictures'];
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ full, empty?, from?, to? }') });
    return undefined;
  }
  checkKeys(value, fieldNames(fields), path, issues);
  const { full, ...rest } = readFields<HudShapePictures>(value, fields, site);
  return full === undefined ? undefined : { full, ...rest };
};

export { shapePicturesAt };
