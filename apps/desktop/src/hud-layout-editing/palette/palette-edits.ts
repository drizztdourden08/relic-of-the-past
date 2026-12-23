/* @layer renderer-components @kind logic */
import { freshName } from '../field-values';
import { COLOR_NAME, NAME_MARK, NEW_COLOR } from './palette.constants';
import { swapColor } from './swap-color';
import type { HudLayout } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';

const withPaletteOf = (layout: HudLayout, palette: Record<string, string>): HudLayout =>
  (Object.keys(palette).length > 0 ? { ...layout, palette } : { ...layout, palette: undefined });

const addColor: LayoutChange = (layout) => {
  const palette = layout.palette ?? {};
  return withPaletteOf(layout, { ...palette, [freshName(COLOR_NAME, Object.keys(palette))]: NEW_COLOR });
};

const setColor = (name: string, color: string): LayoutChange => (layout) =>
  withPaletteOf(layout, { ...layout.palette, [name]: color });

const renameColor = (from: string, to: string): LayoutChange => (layout) => {
  const entries = Object.entries(layout.palette ?? {}).map(([name, color]) => [name === from ? to : name, color]);
  return swapColor(withPaletteOf(layout, Object.fromEntries(entries)), `${NAME_MARK}${from}`, `${NAME_MARK}${to}`);
};

const removeColor = (name: string): LayoutChange => (layout) => {
  const { [name]: color = NEW_COLOR, ...rest } = layout.palette ?? {};
  return swapColor(withPaletteOf(layout, rest), `${NAME_MARK}${name}`, color);
};

export { addColor, removeColor, renameColor, setColor };
