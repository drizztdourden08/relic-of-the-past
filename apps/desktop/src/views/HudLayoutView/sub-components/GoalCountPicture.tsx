/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import { HudNodeRenderer } from '../../../compounds/HudNodeRenderer';
import { useHudStage } from '@app/hud/touch-pad-place';
import { useHudDrawing } from '../behavior/useHudDrawing';
import { useHudViewport } from '../behavior/useHudViewport';
import { usePlacedLayout } from '../behavior/usePlacedLayout';
import { GOAL_COUNT_LAYOUT } from '../HudLayoutView.constants';

const GoalCountPicture = () => {
  const stage = useHudStage();
  const { containerRef, scale, view } = useHudViewport();
  const { ctx, art } = useHudDrawing(scale, GOAL_COUNT_LAYOUT.glyphPack);
  const placed = usePlacedLayout(GOAL_COUNT_LAYOUT, view, ctx);

  return (
    <HudBox ref={containerRef} style={{ ...stage, pointerEvents: 'none', overflow: 'hidden' }}>
      <HudNodeRenderer nodes={placed.rest} {...art} />
    </HudBox>
  );
};

export { GoalCountPicture };
