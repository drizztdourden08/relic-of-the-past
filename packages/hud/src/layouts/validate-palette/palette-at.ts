/* @layer shared-hud @kind logic */
import { PALETTE_MARK } from '../../engine/with-palette/with-palette.constants';
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import type { HudLayout } from '../../types/hud-layout';
import type { Issues } from '../validate-box';

const PATH = 'layout.palette';
const COMMENT = '$comment';
const MAX_COLORS = 200;

const paletteAt = (value: unknown, issues: Issues): HudLayout['palette'] => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path: PATH, message: ISSUE.shape('{ name: color }') }); return undefined; }
  const entries = Object.entries(value).filter(([name]) => name !== COMMENT);
  if (entries.length > MAX_COLORS) {
    issues.push({ path: PATH, message: ISSUE.tooManyColours(entries.length, MAX_COLORS) });
  }
  return Object.fromEntries(entries.flatMap(([name, color]) => {
    if (typeof color === 'string' && color && !color.startsWith(PALETTE_MARK)) return [[name, color] as const];
    issues.push({ path: `${PATH}.${name}`, message: ISSUE.ownColour() });
    return [];
  }));
};

export { paletteAt };
