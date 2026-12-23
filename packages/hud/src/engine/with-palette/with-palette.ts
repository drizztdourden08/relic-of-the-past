/* @layer shared-hud @kind logic */
import { PALETTE_MARK, TEXT_FIELDS } from './with-palette.constants';
import type { HudLayout } from '../../types/hud-layout';

type Palette = NonNullable<HudLayout['palette']>;

const painted = new WeakMap<HudLayout, HudLayout>();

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

const withPalette = (layout: HudLayout): HudLayout => {
  if (!layout.palette) return layout;
  const ready = painted.get(layout) ?? paintAny(layout, layout.palette) as HudLayout;
  painted.set(layout, ready);
  return ready;
};

export { withPalette };
