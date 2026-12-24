/* @layer renderer-components @kind logic */
import { NAME_MARK } from './palette.constants';
import { swapColor } from './swap-color';
import { withPaletteOf } from './with-palette-of';
import type { LayoutChange } from '../layout-roots';

const renameColor = (from: string, to: string): LayoutChange => (layout) => {
  const entries = Object.entries(layout.palette ?? {}).map(([name, color]) => [name === from ? to : name, color] as const);
  return swapColor(withPaletteOf(layout, Object.fromEntries(entries)), `${NAME_MARK}${from}`, `${NAME_MARK}${to}`);
};

export { renameColor };
