/* @layer shared-hud @kind logic */
import { SDL_AXIS, SDL_BUTTON } from '@rotp/game-data';
import { HUD_PRESSES, choiceValues, fieldNames } from '../../schema';
import { ISSUE } from '../issue-texts';
import { checkKeys, oneOf } from '../validate-box';
import { readFields } from '../validate-fields';
import { slotValueAt } from './slot-value-at';
import { LOOK_FIELDS, SOURCES } from './glyph-spec.constants';
import type { HudGlyphPosition } from '../../types/hud-node';
import type { NodeContext } from '../node-context.type';
import type { SpecReader } from '../validate-node.type';
import type { GlyphSource, GlyphSpec } from './glyph-spec.type';

const isGlyphPosition = (value: string): value is HudGlyphPosition =>
  value === 'DPAD' || value in SDL_BUTTON || value in SDL_AXIS;

const positionAt = (raw: unknown, path: string, { issues }: NodeContext): GlyphSource | null => {
  if (typeof raw === 'string' && isGlyphPosition(raw)) return { position: raw };
  issues.push({ path: `${path}.position`, message: ISSUE.position(raw) });
  return null;
};

const pressAt = (value: Record<string, unknown>, path: string, { issues, menu }: NodeContext): GlyphSource | null => {
  if (!menu) issues.push({ path: `${path}.press`, message: ISSUE.menuOnly('presses') });
  const press = oneOf(value.press, choiceValues(HUD_PRESSES), `${path}.press`, issues);
  const tap = value.tap === undefined ? undefined : oneOf(value.tap, choiceValues(HUD_PRESSES), `${path}.tap`, issues);
  return press ? { press, ...(tap ? { tap } : {}) } : null;
};

const sourceAt = (value: Record<string, unknown>, path: string, ctx: NodeContext): GlyphSource | null => {
  if (value.position !== undefined) return positionAt(value.position, path, ctx);
  if (value.press !== undefined) return pressAt(value, path, ctx);
  if (value.slot === undefined) return {};
  const slot = slotValueAt(value.slot, `${path}.slot`, ctx);
  return slot === null ? null : { slot };
};

const glyphSpec: SpecReader = (value, path, ctx) => {
  const { issues, menu } = ctx;
  checkKeys(value, ['type', 'pack', 'tap', ...fieldNames(LOOK_FIELDS), ...SOURCES], path, issues);
  if (value.live !== undefined && value.position !== 'DPAD') issues.push({ path: `${path}.live`, message: ISSUE.position(value.position) });
  const named = SOURCES.filter((key) => value[key] !== undefined).length;
  if (named > 1 || (named === 0 && !menu)) {
    issues.push({ path, message: ISSUE.glyphSource() });
    return null;
  }
  const source = sourceAt(value, path, ctx);
  const look = readFields<Pick<GlyphSpec, 'cap' | 'live'>>(value, LOOK_FIELDS, { path, ctx });
  return source && { type: 'glyph', ...source, ...(typeof value.pack === 'string' ? { pack: value.pack } : {}), ...look };
};

export { glyphSpec };
