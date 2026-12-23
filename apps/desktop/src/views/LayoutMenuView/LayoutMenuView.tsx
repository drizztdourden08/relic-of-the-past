/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { usePlayClock } from '@app/hud/play-time';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { menuShowsSnapshot } from './behavior/menu-shows-snapshot';
import { useGameSnapshot } from './behavior/useGameSnapshot';
import { useMenuFade } from './behavior/useMenuFade';
import { useMenuHero } from './behavior/useMenuHero';
import { useMenuOpen } from './behavior/useMenuOpen';
import { useMenuTaps } from './behavior/useMenuTaps';
import { usePlayerShown } from './behavior/usePlayerShown';
import { MenuSession } from './sub-components/MenuSession';
import type { LayoutMenuViewProps } from './LayoutMenuView.type';

const LayoutMenuView = (props: LayoutMenuViewProps) => {
  const { menu } = props;

  usePlayClock();
  const layoutId = useHudLayoutStore((s) => s.layout.id);
  const open = useMenuOpen();
  const relay = useMenuTaps();
  const { drawn, session, style } = useMenuFade({ open, enter: menu.enter, exit: menu.exit });
  const hero = useMenuHero(drawn);
  const wanted = useMemo(() => menuShowsSnapshot(menu), [menu]);
  const { url, taken } = useGameSnapshot({ wanted, drawn, session });
  usePlayerShown(!menu.hideLink || (wanted && !taken));

  if (!drawn) return null;
  return (
    <MenuSession
      key={`${layoutId}:${session}`}
      menu={menu}
      open={open}
      style={style}
      relay={relay}
      hero={hero}
      snapshot={url}
    />
  );
};

export { LayoutMenuView };
