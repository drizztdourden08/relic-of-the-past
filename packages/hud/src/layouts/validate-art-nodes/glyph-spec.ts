/* @layer shared-hud @kind logic */
import { SDL_AXIS, SDL_BUTTON } from '@rotp/game-data';
import { HUD_PRESSES, choiceValues } from '../../schema';
import { checkKeys, oneOf } from '../validate-box';
import { slotValueAt } from './slot-value-at';
import type { HudElementSpec, HudGlyphPosition } from '../../types/hud-node';
import type { NodeContext } from '../node-context.type';
import type { SpecReader } from '../validate-node.type';

type GlyphSource = Pick<Extract<HudElementSpec, { type: 'glyph' }>, 'position' | 'slot' | 'press'>;

const SOURCES = ['position', 'slot', 'press'] as const;

const isGlyphPosition = (value: string): value is HudGlyphPosition =>
  value === 'DPAD' || value in SDL_BUTTON || value in SDL_AXIS;

const positionAt = (raw: unknown, path: string, { issues }: NodeContext): GlyphSource | null => {
  if (typeof raw === 'string' && isGlyphPosition(raw)) return { position: raw };
  issues.push(`${path}.position: not an SDL position or 'DPAD': ${JSON.stringify(raw)}`);
  return null;
};

const pressAt = (raw: unknown, path: string, { issues, menu }: NodeContext): GlyphSource | null => {
  if (!menu) issues.push(`${path}.press: only the menu and the quick menu have presses`);
  const press = oneOf(raw, choiceValues(HUD_PRESSES), `${path}.press`, issues);
  return press ? { press } : null;
};

const sourceAt = (value: Record<string, unknown>, path: string, ctx: NodeContext): GlyphSource | null => {
  if (value.position !== undefined) return positionAt(value.position, path, ctx);
  if (value.press !== undefined) return pressAt(value.press, path, ctx);
  if (value.slot === undefined) return {};
  const slot = slotValueAt(value.slot, `${path}.slot`, ctx);
  return slot === null ? null : { slot };
};

const glyphSpec: SpecReader = (value, path, ctx) => {
  const { issues, menu } = ctx;
  checkKeys(value, ['type', 'pack', ...SOURCES], path, issues);
  const named = SOURCES.filter((key) => value[key] !== undefined).length;
  if (named > 1 || (named === 0 && !menu)) {
    issues.push(`${path}: a glyph names either a position or a slot, and exactly one of them`);
    return null;
  }
  const source = sourceAt(value, path, ctx);
  return source && { type: 'glyph', ...source, ...(typeof value.pack === 'string' ? { pack: value.pack } : {}) };
};

export { glyphSpec };
