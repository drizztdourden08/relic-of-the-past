/* @layer shared-hud @kind logic */
import { HUD_CORNERS, choiceValues } from '../../schema';
import { oneOf } from '../validate-box';
import type { HudBoxStyle } from '../../types/hud-style';
import type { Issues } from '../validate-box';

const CORNERS = choiceValues(HUD_CORNERS);

const cornerAt = (value: unknown, path: string, issues: Issues): HudBoxStyle['corner'] => {
  if (!Array.isArray(value)) return oneOf(value, CORNERS, path, issues);
  const [topLeft, topRight, bottomRight, bottomLeft] = value
    .map((corner, i) => oneOf(corner, CORNERS, `${path}[${i}]`, issues));
  if (value.length !== 4) issues.push(`${path}: expected one shape or an array of four`);
  if (!topLeft || !topRight || !bottomRight || !bottomLeft) return undefined;
  return [topLeft, topRight, bottomRight, bottomLeft];
};

export { cornerAt };
