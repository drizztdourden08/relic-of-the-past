/* @layer renderer-hud @kind component */
import { useEffect, useMemo } from 'react';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { HudNodeRenderer } from '../../../../compounds/HudNodeRenderer';
import { useHudDrawing } from '../../../HudLayoutView/behavior/useHudDrawing';
import { useHudViewport } from '../../../HudLayoutView/behavior/useHudViewport';
import { HudSessionBox } from '../../../HudLayoutView/sub-components/HudSessionBox';
import { eventOfTap } from '../../behavior/event-of-tap';
import { stayingNodes } from '../../behavior/staying-nodes';
import { useMenuEngine } from '../../behavior/useMenuEngine';
import { useMenuFeed } from '../../behavior/useMenuFeed';
import { usePressedSlot } from '../../behavior/usePressedSlot';
import { useSessionDrawing } from '../../behavior/useSessionDrawing';
import type { MenuSessionProps } from '../../LayoutMenuView.type';

const MenuSession = (props: MenuSessionProps) => {
  const { menu, open, fade, relay, hero, snapshot } = props;

  const glyphPack = useHudLayoutStore((s) => s.layout.glyphPack);
  const { containerRef, scale, view, isMeasured } = useHudViewport();
  const { ctx, art } = useHudDrawing(scale, glyphPack);
  const { pressed, notePress } = usePressedSlot();
  const scope = useMemo(() => ({ ...art.dataScope, pressed_slot: pressed }), [art.dataScope, pressed]);
  const feed = useMenuFeed(scope);
  const { placed, focus, numbers, send } = useMenuEngine({ menu, feed, size: view, ctx });
  const drawing = useSessionDrawing({ menu, hero, snapshot, open, focus, send });
  const dataScope = useMemo(() => ({ ...art.dataScope, ...numbers }), [art.dataScope, numbers]);
  const nodes = useMemo(() => {
    if (!isMeasured) return [];
    return open ? placed : stayingNodes(placed);
  }, [isMeasured, open, placed]);

  useEffect(() => {
    if (!open) return;
    relay.listen((tap) => {
      notePress(tap);
      send(eventOfTap(tap));
    });
    return () => relay.listen(null);
  }, [notePress, open, relay, send]);

  return (
    <HudSessionBox ref={containerRef} touchable={open} fade={fade}>
      <HudNodeRenderer nodes={nodes} {...art} dataScope={dataScope} menu={drawing} />
    </HudSessionBox>
  );
};

export { MenuSession };
