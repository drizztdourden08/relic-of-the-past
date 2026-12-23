/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { HudNodeRenderer } from '../../compounds/HudNodeRenderer';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutInUse } from '@app/hud/layout-in-use';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useClusterVisibility } from './behavior/useClusterVisibility';
import { useHudDrawing } from './behavior/useHudDrawing';
import { useHudViewport } from './behavior/useHudViewport';
import { usePlacedLayout } from './behavior/usePlacedLayout';
import { CLUSTER_FADE } from './HudLayoutView.constants';
import type { HudLayoutViewProps } from './HudLayoutView.type';

const HudLayoutView = (props: HudLayoutViewProps = {}) => {
  const { showAllChips = false, slideTransform, slideTransition } = props;

  useLayoutInUse();
  const layout = useHudLayoutStore((s) => s.layout);
  const menuHolding = useGameUIStore((s) => s.hostMenu.holding && s.mode === 'paused_menu');
  const { containerRef, scale, view } = useHudViewport();

  const { signature, ctx, art } = useHudDrawing(scale, layout.glyphPack);
  const visible = useClusterVisibility(layout.inGameplay, signature, showAllChips);
  const placed = usePlacedLayout(layout, view, ctx);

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
      <HudNodeRenderer nodes={placed.rest} {...art} />

      {!menuHolding && (
        <HudBox style={{ position: 'absolute', inset: 0, opacity: visible ? 1 : 0, transition: CLUSTER_FADE }}>
          <HudNodeRenderer nodes={placed.buttons} {...art} />
        </HudBox>
      )}
    </HudBox>
  );
};

export { HudLayoutView };
