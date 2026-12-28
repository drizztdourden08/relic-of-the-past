/* @layer shared-hud @kind logic */
import { HUD_BLENDS, HUD_TABLES, choiceValues, fieldNames } from '../../schema';
import { ISSUE } from '../issue-texts';
import { artFileAt, checkKeys, isRecord, oneOf } from '../validate-box';
import { shareAt } from './share-at';
import { zoomAt } from './zoom-at';
import type { HudTexture } from '../../types/hud-style';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const textureAt = (value: unknown, path: string, issues: Issues, context: ValueContext): HudTexture | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ file, zoom?, opacity?, blend? }') }); return undefined; }
  checkKeys(value, fieldNames(HUD_TABLES.texture), path, issues);
  const file = artFileAt(value.file, `${path}.file`, issues);
  const zoom = zoomAt(value.zoom, `${path}.zoom`, issues, context);
  const opacity = shareAt(value.opacity, `${path}.opacity`, issues, context);
  const blend = oneOf(value.blend, choiceValues(HUD_BLENDS), `${path}.blend`, issues);
  if (!file) return undefined;
  return {
    file, ...(zoom !== undefined ? { zoom } : {}), ...(opacity !== undefined ? { opacity } : {}), ...(blend ? { blend } : {}),
  };
};

export { textureAt };
