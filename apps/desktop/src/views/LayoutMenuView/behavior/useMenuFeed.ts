/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { useLocale, useT, useText } from '@drizztdourden08/brock-react';
import { buildMenuData } from '@app/hud/menu-data';
import type { MenuFeed } from '../LayoutMenuView.type';
import { useMenuGame } from './useMenuGame';

const useMenuFeed = (scope: Readonly<Record<string, number>>): MenuFeed => {
  const game = useMenuGame();
  const t = useT();
  const text = useText();
  const { locale: language } = useLocale();
  const built = useMemo(() => buildMenuData(game, { t, text, language }), [game, language, t, text]);

  return useMemo(
    () => ({ game, data: { ...built, numbers: { ...scope, ...built.numbers } } }),
    [built, game, scope],
  );
};

export { useMenuFeed };
