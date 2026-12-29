/* @layer renderer-hud @kind component */
import { forwardRef } from 'react';
import { useHudStage } from '@app/hud/touch-pad-place';
import { HudBox } from '../../../primitives/HudBox';
import type { HudSessionBoxProps } from './HudSessionBox.type';

const HudSessionBox = forwardRef<HTMLElement, HudSessionBoxProps>((props, ref) => {
  const { touchable, reacts = false, fade, spills = false, handlers, children } = props;
  const stage = useHudStage();

  return (
    <HudBox
      ref={ref}
      {...handlers}
      style={{
        ...stage, overflow: spills ? 'visible' : 'hidden', touchAction: 'none',
        pointerEvents: touchable ? 'auto' : 'none', cursor: reacts ? 'pointer' : 'default', ...fade,
      }}
    >
      {children}
    </HudBox>
  );
});

export { HudSessionBox };
