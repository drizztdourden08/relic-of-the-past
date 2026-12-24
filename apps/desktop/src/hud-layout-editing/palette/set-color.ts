/* @layer renderer-components @kind logic */
import { withPaletteOf } from './with-palette-of';
import type { LayoutChange } from '../layout-roots';

const setColor = (name: string, color: string): LayoutChange => (layout) =>
  withPaletteOf(layout, { ...layout.palette, [name]: color });

export { setColor };
