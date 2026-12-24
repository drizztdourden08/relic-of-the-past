/* @layer renderer-components @kind logic */
import { freshName } from '../field-values';
import { COLOR_NAME, NEW_COLOR } from './palette.constants';
import { withPaletteOf } from './with-palette-of';
import type { LayoutChange } from '../layout-roots';

const addColor: LayoutChange = (layout) => {
  const palette = layout.palette ?? {};
  return withPaletteOf(layout, { ...palette, [freshName(COLOR_NAME, Object.keys(palette))]: NEW_COLOR });
};

export { addColor };
