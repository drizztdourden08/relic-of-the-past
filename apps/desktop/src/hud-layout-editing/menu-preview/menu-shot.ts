/* @layer renderer-components @kind logic */
import { withPalette } from '@rotp/hud';
import type { HudLayout, HudMenuLayoutInput } from '@rotp/hud';
import { MENU_ROOT, QUICK_ROOT } from './menu-preview.constants';
import { shootMenu } from './shoot-menu';
import { shootQuick } from './shoot-quick';
import { failedScreen, inTheDraft, menuChain, unplacedScreen } from './trouble';
import type { MenuLook, MenuShot } from './menu-preview.type';
import type { MenuTrouble } from './trouble';

const shotOf = ({ menu, quick }: HudLayout, key: string, input: HudMenuLayoutInput): MenuShot | null => {
  if (menu && key.startsWith(MENU_ROOT)) return shootMenu(menu, key, input);
  return quick && key.startsWith(QUICK_ROOT) ? shootQuick(quick, input) : null;
};

const asTrouble = (trouble: MenuTrouble | null): MenuLook | null =>
  trouble && { shot: null, trouble: inTheDraft(trouble) };

const menuShot = (layout: HudLayout, key: string, input: HudMenuLayoutInput): MenuLook | null => {
  const drawn = withPalette(layout);
  const chain = menuChain(drawn, key);
  try {
    const shot = shotOf(drawn, key, input);
    return shot && (asTrouble(unplacedScreen(chain, shot.placed)) ?? { shot, trouble: null });
  } catch {
    return asTrouble(failedScreen(chain, drawn, input));
  }
};

export { menuShot };
