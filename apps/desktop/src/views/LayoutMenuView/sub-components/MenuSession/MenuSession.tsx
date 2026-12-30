/* @layer renderer-hud @kind component */
import { useEffect, useMemo } from 'react';
import { useMapPage } from '@app/game/map-view';
import { useWorldPage } from '@app/game/world-map';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { HudNodeRenderer } from '../../../../compounds/HudNodeRenderer';
import { useHudDrawing } from '../../../HudLayoutView/behavior/useHudDrawing';
import { useHudViewport } from '../../../HudLayoutView/behavior/useHudViewport';
import { HudSessionBox } from '../../../HudLayoutView/sub-components/HudSessionBox';
import { eventOfTap } from '../../behavior/event-of-tap';
import { stayingNodes } from '../../behavior/staying-nodes';
import { useMapHands } from '../../behavior/useMapHands';
import { useMapOpening } from '../../behavior/useMapOpening';
import { useMapPageFocus } from '../../behavior/useMapPageFocus';
import { useMapPan } from '../../behavior/useMapPan';
import { useMenuEngine } from '../../behavior/useMenuEngine';
import { useMenuEscape } from '../../behavior/useMenuEscape';
import { useMenuFeed } from '../../behavior/useMenuFeed';
import { useMenuPointer } from '../../behavior/useMenuPointer';
import { useTouchTargets } from '../../behavior/useTouchTargets';
import { usePressedSlot } from '../../behavior/usePressedSlot';
import { useSessionDrawing } from '../../behavior/useSessionDrawing';
import type { MenuSessionProps } from '../../LayoutMenuView.type';
import { DragPicture } from '../DragPicture';
import { TouchTargets } from '../TouchTargets';

const MenuSession = (props: MenuSessionProps) => {
  const { menu, open, fade, relay, hero, snapshot } = props;

  const viewport = useHudViewport();
  const { containerRef, scale, view, isMeasured } = viewport;
  const hud = useHudDrawing(scale, useHudLayoutStore((s) => s.layout.glyphPack));
  const { ctx, art } = hud;
  const { pressed, notePress } = usePressedSlot();
  const scope = useMemo(() => ({ ...art.dataScope, pressed_slot: pressed }), [art.dataScope, pressed]);
  const page = useMapPage();
  const world = useWorldPage();
  const feed = useMenuFeed(scope, page, world);
  const engine = useMenuEngine({ menu, feed, size: view, ctx });
  const { placed, focus, numbers, send } = engine;
  const { spots, nodes: onButtons } = useTouchTargets(viewport, hud);
  const { drag, reacts, showsButtons, handlers } = useMenuPointer({ ...engine, menu, open, scale, spots, containerRef });
  useMenuEscape(open, send);
  const { handlers: mapHandlers, isByMouse, noteTap } = useMapHands({ placed, scale, containerRef, page, handlers });
  useMapPageFocus(focus, isByMouse);
  useMapPan({ ...engine, open, relay, page, world: world?.view ?? null });
  useMapOpening(menu, page !== null || world !== null, send);
  const drawing = useSessionDrawing({ menu, hero, snapshot, focus });
  const dataScope = useMemo(() => ({ ...art.dataScope, ...numbers }), [art.dataScope, numbers]);
  const content = useMemo(
    () => ({ ...art.content, map: { around: art.content.map?.around ?? null, floor: page?.view ?? null, world: world?.view ?? null } }),
    [art.content, page, world],
  );
  const nodes = useMemo(() => {
    if (!isMeasured) return [];
    return open ? placed : stayingNodes(placed);
  }, [isMeasured, open, placed]);

  useEffect(() => {
    if (!open) return;
    relay.listen((tap) => {
      notePress(tap);
      noteTap();
      send(eventOfTap(tap));
    });
    return () => relay.listen(null);
  }, [notePress, noteTap, open, relay, send]);

  return (
    <HudSessionBox
      ref={containerRef}
      touchable={open}
      reacts={reacts}
      fade={fade}
      spills={showsButtons}
      handlers={page ? mapHandlers : handlers}
    >
      <HudNodeRenderer nodes={nodes} {...art} content={content} dataScope={dataScope} menu={drawing} />
      {showsButtons && (
        <TouchTargets spots={spots} scale={scale}><HudNodeRenderer nodes={onButtons} {...art} /></TouchTargets>
      )}
      <DragPicture drag={drag} placed={nodes}>
        {(held, origin) => (
          <HudNodeRenderer nodes={held} {...art} origin={origin} dataScope={dataScope} menu={{ ...drawing, veil: undefined }} />
        )}
      </DragPicture>
    </HudSessionBox>
  );
};

export { MenuSession };
