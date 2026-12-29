/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { withPalette } from '@rotp/hud';
import { HudBox } from '../../primitives/HudBox';
import { HudNodeRenderer } from '../../compounds/HudNodeRenderer';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutInUse } from '@app/hud/layout-in-use';
import { useHudStage } from '@app/hud/touch-pad-place';
import { onTouchPad } from './behavior/on-touch-pad';
import { useClusterVisibility } from './behavior/useClusterVisibility';
import { useHudDrawing } from './behavior/useHudDrawing';
import { useHudViewport } from './behavior/useHudViewport';
import { usePlacedLayout } from './behavior/usePlacedLayout';
import { usePlayHud } from './behavior/usePlayHud';
import { useTouchPad } from './behavior/useTouchPad';
import { CLUSTER_FADE } from './HudLayoutView.constants';
import type { HudLayoutViewProps } from './HudLayoutView.type';

const HudLayoutView = (props: HudLayoutViewProps = {}) => {
  const { showAllChips = false, slideTransform, slideTransition } = props;

  useLayoutInUse();
  const layout = withPalette(useHudLayoutStore((s) => s.layout));
  const stage = useHudStage();
  const viewport = useHudViewport();
  const { containerRef, scale, view } = viewport;

  const { signature, ctx, art } = useHudDrawing(scale, layout.glyphPack);
  const pad = useTouchPad(viewport, art.content.slots);
  const visible = useClusterVisibility(layout.inGameplay, signature, showAllChips || pad !== null);
  const placed = usePlacedLayout(layout, view, ctx);
  const play = usePlayHud(useMemo(() => onTouchPad(placed, pad), [pad, placed]), visible);

  return (
    <HudBox
      ref={containerRef}
      style={{
        ...stage,
        pointerEvents: 'none',
        overflow: pad ? 'visible' : 'hidden',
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
