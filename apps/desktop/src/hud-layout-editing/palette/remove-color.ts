/* @layer renderer-components @kind logic */
import { NAME_MARK, NEW_COLOR } from './palette.constants';
import { swapColor } from './swap-color';
import { withPaletteOf } from './with-palette-of';
import type { LayoutChange } from '../layout-roots';

const removeColor = (name: string): LayoutChange => (layout) => {
  const { [name]: color = NEW_COLOR, ...rest } = layout.palette ?? {};
  return swapColor(withPaletteOf(layout, rest), `${NAME_MARK}${name}`, color);
};

export { removeColor };
