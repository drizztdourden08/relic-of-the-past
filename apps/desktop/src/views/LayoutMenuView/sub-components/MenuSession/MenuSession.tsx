/* @layer renderer-hud @kind component */
import { useEffect, useMemo } from 'react';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { HudNodeRenderer } from '../../../../compounds/HudNodeRenderer';
import { HudBox } from '../../../../primitives/HudBox';
import { useHudDrawing } from '../../../HudLayoutView/behavior/useHudDrawing';
import { useHudViewport } from '../../../HudLayoutView/behavior/useHudViewport';
import { eventOfTap } from '../../behavior/event-of-tap';
import { useMenuEngine } from '../../behavior/useMenuEngine';
import { useMenuFeed } from '../../behavior/useMenuFeed';
import { useSessionDrawing } from '../../behavior/useSessionDrawing';
import type { MenuSessionProps } from '../../LayoutMenuView.type';

const MenuSession = (props: MenuSessionProps) => {
  const { menu, open, style, relay, hero, snapshot } = props;

  const glyphPack = useHudLayoutStore((s) => s.layout.glyphPack);
  const { containerRef, scale, view } = useHudViewport();
  const { ctx, art } = useHudDrawing(scale, glyphPack);
  const feed = useMenuFeed(art.dataScope);
  const { placed, focus, numbers, send } = useMenuEngine({ menu, feed, size: view, ctx });
  const drawing = useSessionDrawing({ menu, hero, snapshot, open, focus, send });
  const dataScope = useMemo(() => ({ ...art.dataScope, ...numbers }), [art.dataScope, numbers]);

  useEffect(() => {
    if (!open) return;
    relay.listen((tap) => send(eventOfTap(tap)));
    return () => relay.listen(null);
  }, [open, relay, send]);

  return (
    <HudBox
      ref={containerRef}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: open ? 'auto' : 'none', ...style }}
    >
      <HudNodeRenderer nodes={placed} {...art} dataScope={dataScope} menu={drawing} />
    </HudBox>
  );
};

export { MenuSession };
