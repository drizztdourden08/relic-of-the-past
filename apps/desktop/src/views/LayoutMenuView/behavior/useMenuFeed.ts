/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { useLocale, useT, useText } from '@drizztdourden08/brock-react';
import { NO_MAP_PAGE } from '@rotp/hud';
import type { MapPage } from '@app/game/map-view';
import type { WorldPage } from '@app/game/world-map';
import { buildMenuData } from '@app/hud/menu-data';
import type { MenuFeed } from '../LayoutMenuView.type';
import { useMenuGame } from './useMenuGame';

const useMenuFeed = (
  scope: Readonly<Record<string, number>>, page: MapPage | null = null, world: WorldPage | null = null,
): MenuFeed => {
  const game = useMenuGame();
  const t = useT();
  const text = useText();
  const { locale: language } = useLocale();
  const built = useMemo(() => buildMenuData(game, { t, text, language }), [game, language, t, text]);

  return useMemo(
    () => ({
      game,
      data: {
        lists: { ...built.lists, ...page?.lists },
        numbers: { ...scope, ...built.numbers, ...NO_MAP_PAGE, ...page?.numbers, ...world?.numbers },
        texts: { ...built.texts, floor_name: '', ...page?.texts },
      },
    }),
    [built, game, page, scope, world],
  );
};

export { useMenuFeed };
