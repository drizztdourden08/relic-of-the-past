/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { layoutHud, withPalette } from '@rotp/hud';
import { HudNodeRenderer } from '@app/compounds/HudNodeRenderer';
import { useHudDrawing } from '@app/views/HudLayoutView/behavior/useHudDrawing';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { MINIMAP_VIEW, UNIT_PX } from '../MapRoute.constants';
import { minimapScreen } from '../behavior/minimap-screen';

const MinimapBoard = () => {
  const layout = useHudLayoutStore((s) => s.layout);
  const { art, ctx } = useHudDrawing(UNIT_PX, layout.glyphPack);
  const doc = useMemo(() => {
    const drawn = withPalette(layout);
    const screen = minimapScreen(drawn);
    return screen && { ...drawn, screen };
  }, [layout]);
  const nodes = useMemo(() => (doc ? layoutHud(doc, MINIMAP_VIEW, ctx) : []), [ctx, doc]);

  if (!art.content.map?.around) return null;
  return <HudNodeRenderer nodes={nodes} {...art} />;
};

export { MinimapBoard };
