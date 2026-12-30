/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { FRESH_MENU, NO_MAP_PAGE, layoutMenu, openMenu, withPalette } from '@rotp/hud';
import type { HudMenuData } from '@rotp/hud';
import { HudNodeRenderer } from '@app/compounds/HudNodeRenderer';
import { useMapPage } from '@app/game/map-view';
import { useMenuFeed } from '@app/views/LayoutMenuView/behavior/useMenuFeed';
import { useHudDrawing } from '@app/views/HudLayoutView/behavior/useHudDrawing';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { MAP_VIEW, UNIT_PX } from '../MapRoute.constants';
import { mapMenu } from '../behavior/map-menu';

const MapBoard = () => {
  const layout = useHudLayoutStore((s) => s.layout);
  const { art, ctx } = useHudDrawing(UNIT_PX, layout.glyphPack);
  const page = useMapPage();
  const { data } = useMenuFeed(art.dataScope, page);
  const menu = useMemo(() => mapMenu(withPalette(layout)), [layout]);
  const placed = useMemo(() => {
    if (!menu || !page) return null;
    const known: HudMenuData = { ...data, numbers: { ...NO_MAP_PAGE, ...data.numbers, choice_log_view: 1, map_alone: 1 } };
    return layoutMenu(menu, openMenu(menu, known, FRESH_MENU), { data: known, size: MAP_VIEW, words: ctx.words, controls: ctx.controls });
  }, [ctx.controls, ctx.words, data, menu, page]);
  const content = useMemo(() => ({ ...art.content, map: { around: null, floor: page?.view ?? null } }), [art.content, page]);
  if (!placed) return null;

  return <HudNodeRenderer nodes={placed.placed} {...art} content={content} dataScope={{ ...art.dataScope, ...data.numbers }} menu={{}} />;
};

export { MapBoard };
