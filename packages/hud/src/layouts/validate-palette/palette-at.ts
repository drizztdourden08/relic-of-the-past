/* @layer shared-hud @kind logic */
import { PALETTE_MARK } from '../../engine/with-palette/with-palette.constants';
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import { COMMENT_KEY } from '../validate-box/validate-box.constants';
import { MAX_COLORS, PALETTE_PATH } from './palette-at.constants';
import type { HudLayout } from '../../types/hud-layout';
import type { Issues } from '../validate-box';

const paletteAt = (value: unknown, issues: Issues): HudLayout['palette'] => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path: PALETTE_PATH, message: ISSUE.shape('{ name: color }') }); return undefined; }
  const entries = Object.entries(value).filter(([name]) => name !== COMMENT_KEY);
  if (entries.length > MAX_COLORS) {
    issues.push({ path: PALETTE_PATH, message: ISSUE.tooManyColours(entries.length, MAX_COLORS) });
  }
  return Object.fromEntries(entries.flatMap(([name, color]) => {
    if (typeof color === 'string' && color && !color.startsWith(PALETTE_MARK)) return [[name, color] as const];
    issues.push({ path: `${PALETTE_PATH}.${name}`, message: ISSUE.ownColour() });
    return [];
  }));
};

export { paletteAt };
