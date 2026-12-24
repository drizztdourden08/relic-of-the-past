/* @layer renderer-components @kind logic */
import type { LayoutChange } from '../layout-roots';
import type { ScreenSlot } from './layout-screens.type';

const removeScreen = (slot: ScreenSlot): LayoutChange => (layout) => ({ ...layout, [slot]: undefined });

export { removeScreen };
