/* @layer renderer-components @kind logic */
import { DROP_CLASS } from '@app/views/HudLayoutEditor/sub-components/OutlineRow.constants';
import type { OutlineRowClassInput } from './outline-row-classes.type';

const outlineRowClasses = (input: OutlineRowClassInput): string => {
  const { dropZone, locked, isScreen } = input;
  const flags: Readonly<Record<string, boolean>> = {
    'is-selected': input.selected,
    'is-dragging': input.dragging,
    'is-locked': Boolean(locked),
    'is-screen': Boolean(isScreen),
    'is-shaking': input.shaking,
    'is-hidden': input.hidden,
    'is-pinned': input.pinned,
  };
  const on = Object.keys(flags).filter((name) => flags[name]);
  return ['hud-outline__row', ...(dropZone ? [DROP_CLASS[dropZone]] : []), ...on].join(' ');
};

export { outlineRowClasses };
