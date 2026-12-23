/* @layer renderer-components @kind logic */
import { namesUsedBy } from './names-used-by';
import type { HudLayout } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { ScreenSlot } from './layout-screens.type';

const joined = <T>(
  own: Readonly<Record<string, T>> | undefined, more: Readonly<Record<string, T>> | undefined, wanted: ReadonlySet<string>,
): Record<string, T> | undefined => {
  const added = Object.entries(more ?? {}).filter(([name]) => wanted.has(name));
  return own || added.length > 0 ? { ...Object.fromEntries(added), ...own } : undefined;
};

const addScreen = (slot: ScreenSlot, source: HudLayout): LayoutChange => (layout) => {
  const { parts, colors } = namesUsedBy(source[slot], source.parts);
  return {
    ...layout,
    [slot]: source[slot],
    parts: joined(layout.parts, source.parts, parts),
    palette: joined(layout.palette, source.palette, colors),
  };
};

const removeScreen = (slot: ScreenSlot): LayoutChange => (layout) => ({ ...layout, [slot]: undefined });

export { addScreen, removeScreen };
