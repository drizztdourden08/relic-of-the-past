/* @layer renderer-hud @kind component */
import { useEffect, useMemo } from 'react';
import { layoutHud, streamerWidthOf } from '@rotp/hud';
import { HudBox } from '../../../primitives/HudBox';
import { HudNodeRenderer } from '../../../compounds/HudNodeRenderer';
import { useHudDrawing } from '../behavior/useHudDrawing';
import { useHudViewport } from '../behavior/useHudViewport';
import type { HudStreamerPanelProps } from './HudStreamerPanel.type';

const HudStreamerPanel = ({ layout, panel, onWidth }: HudStreamerPanelProps) => {
  const { containerRef, scale, view } = useHudViewport();
  const { ctx, art } = useHudDrawing(scale, layout.glyphPack);
  const units = streamerWidthOf(panel);
  const width = Math.round(units * scale);
  const nodes = useMemo(
    () => layoutHud({ ...layout, screen: panel }, { w: units, h: view.h }, ctx),
    [ctx, layout, panel, units, view.h],
  );

  useEffect(() => {
    onWidth(width);
    return () => onWidth(0);
  }, [onWidth, width]);

  return (
    <HudBox
      ref={containerRef}
      style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width, overflow: 'hidden', pointerEvents: 'none' }}
    >
      <HudNodeRenderer nodes={nodes} {...art} />
    </HudBox>
  );
};

export { HudStreamerPanel };
