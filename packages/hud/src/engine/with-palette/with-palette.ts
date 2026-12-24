/* @layer shared-hud @kind logic */
import { withParts } from '../with-parts';
import { PALETTE_MARK, TEXT_FIELDS } from './with-palette.constants';
import type { HudLayout } from '../../types/hud-layout';
import type { Palette } from './with-palette.type';

const ready = new WeakMap<HudLayout, HudLayout>();

const paintAny = (value: unknown, palette: Palette): unknown => {
  if (typeof value === 'string') {
    return value.startsWith(PALETTE_MARK) ? palette[value.slice(PALETTE_MARK.length)] ?? value : value;
  }
  if (Array.isArray(value)) return value.map((one) => paintAny(one, palette));
  if (typeof value !== 'object' || value === null) return value;
  return Object.fromEntries(
    Object.entries(value).map(([field, one]) => [field, TEXT_FIELDS.has(field) ? one : paintAny(one, palette)]),
  );
};

const paintLayout = (layout: HudLayout): HudLayout => {
  const { palette, ...plain } = layout;
  return palette ? paintAny(plain, palette) as HudLayout : layout;
};

const withPalette = (layout: HudLayout): HudLayout => {
  if (!layout.palette && !layout.parts) return layout;
  const done = ready.get(layout) ?? paintLayout(withParts(layout));
  ready.set(layout, done);
  return done;
};

export { withPalette };
