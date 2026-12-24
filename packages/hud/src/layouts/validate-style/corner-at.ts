/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { oneOf } from '../validate-box';
import { CORNERS } from './validate-style.constants';
import type { HudBoxStyle } from '../../types/hud-style';
import type { Issues } from '../validate-box';

const cornerAt = (value: unknown, path: string, issues: Issues): HudBoxStyle['corner'] => {
  if (!Array.isArray(value)) return oneOf(value, CORNERS, path, issues);
  const [topLeft, topRight, bottomRight, bottomLeft] = value
    .map((corner, i) => oneOf(corner, CORNERS, `${path}[${i}]`, issues));
  if (value.length !== 4) issues.push({ path, message: ISSUE.oneOrFour() });
  if (!topLeft || !topRight || !bottomRight || !bottomLeft) return undefined;
  return [topLeft, topRight, bottomRight, bottomLeft];
};

export { cornerAt };
