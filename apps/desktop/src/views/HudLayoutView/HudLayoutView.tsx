/* @layer renderer-hud @kind component */
import { withPalette } from '@rotp/hud';
import { HudBox } from '../../primitives/HudBox';
import { HudNodeRenderer } from '../../compounds/HudNodeRenderer';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutInUse } from '@app/hud/layout-in-use';
import { useClusterVisibility } from './behavior/useClusterVisibility';
import { useHudDrawing } from './behavior/useHudDrawing';
import { useHudViewport } from './behavior/useHudViewport';
import { usePlacedLayout } from './behavior/usePlacedLayout';
import { usePlayHud } from './behavior/usePlayHud';
import { CLUSTER_FADE } from './HudLayoutView.constants';
import type { HudLayoutViewProps } from './HudLayoutView.type';

const HudLayoutView = (props: HudLayoutViewProps = {}) => {
  const { showAllChips = false, slideTransform, slideTransition } = props;

  useLayoutInUse();
  const layout = withPalette(useHudLayoutStore((s) => s.layout));
  const { containerRef, scale, view } = useHudViewport();

  const { signature, ctx, art } = useHudDrawing(scale, layout.glyphPack);
  const visible = useClusterVisibility(layout.inGameplay, signature, showAllChips);
  const placed = usePlacedLayout(layout, view, ctx);
  const play = usePlayHud(placed, visible);

  return (
    <HudBox
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        transform: slideTransform,
        transition: slideTransition,
      }}
    >
      <HudNodeRenderer nodes={play.rest} {...art} />

      {play.buttons.length > 0 && (
        <HudBox style={{ position: 'absolute', inset: 0, opacity: play.opacity, transition: CLUSTER_FADE }}>
          <HudNodeRenderer nodes={play.buttons} {...art} />
        </HudBox>
      )}
    </HudBox>
  );
};

export { HudLayoutView };
