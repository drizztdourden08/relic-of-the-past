/* @layer renderer-hud @kind component */
import { forwardRef } from 'react';
import { HudBox } from '../../../primitives/HudBox';
import type { HudSessionBoxProps } from './HudSessionBox.type';

const HudSessionBox = forwardRef<HTMLElement, HudSessionBoxProps>((props, ref) => {
  const { touchable, fade, children } = props;

  return (
    <HudBox
      ref={ref}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: touchable ? 'auto' : 'none', ...fade }}
    >
      {children}
    </HudBox>
  );
});

export { HudSessionBox };
