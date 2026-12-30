/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { useCoverTouchControls } from '@app/hooks/useCoverTouchControls';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { menuShowsSnapshot } from './behavior/menu-shows-snapshot';
import { useBirdPage } from './behavior/useBirdPage';
import { useGameSnapshot } from './behavior/useGameSnapshot';
import { useMapWanted } from './behavior/useMapWanted';
import { useMenuFade } from './behavior/useMenuFade';
import { useMenuHero } from './behavior/useMenuHero';
import { useMenuOpen } from './behavior/useMenuOpen';
import { useMenuTaps } from './behavior/useMenuTaps';
import { usePlayerShown } from './behavior/usePlayerShown';
import { MenuSession } from './sub-components/MenuSession';
import type { LayoutMenuViewProps } from './LayoutMenuView.type';

const LayoutMenuView = (props: LayoutMenuViewProps) => {
  const { menu } = props;

  const layoutId = useHudLayoutStore((s) => s.layout.id);
  const isBirdAsked = useBirdPage(menu);
  const open = useMenuOpen() || isBirdAsked;
  const relay = useMenuTaps(menu.roleButtons);
  const { drawn, session, style } = useMenuFade({ open, enter: menu.enter, exit: menu.exit });
  const hero = useMenuHero(drawn);
  const wanted = useMemo(() => menuShowsSnapshot(menu), [menu]);
  const { url, taken } = useGameSnapshot({ wanted, drawn, session });
  usePlayerShown(!menu.hideLink || (wanted && !taken));
  useCoverTouchControls(open);
  useMapWanted(menu);

  if (!drawn) return null;
  return (
    <MenuSession
      key={`${layoutId}:${session}`}
      menu={menu}
      open={open}
      fade={style}
      relay={relay}
      hero={hero}
      snapshot={url}
    />
  );
};

export { LayoutMenuView };
