/* @layer renderer-components @kind logic */
import { withPalette } from '@rotp/hud';
import type { HudLayout, HudMenuLayoutInput } from '@rotp/hud';
import { FILES_ROOT, MENU_ROOT, QUICK_ROOT } from './menu-preview.constants';
import { shootFiles } from './shoot-files';
import { shootMenu } from './shoot-menu';
import { shootQuick } from './shoot-quick';
import { failedScreen, inTheDraft, menuChain, unplacedScreen } from './trouble';
import type { MenuLook, MenuShot } from './menu-preview.type';
import type { MenuTrouble } from './trouble';

const shotOf = ({ menu, quick, files }: HudLayout, key: string, input: HudMenuLayoutInput): MenuShot | null => {
  if (menu && key.startsWith(MENU_ROOT)) return shootMenu(menu, key, input);
  if (files && key.startsWith(FILES_ROOT)) return shootFiles(files, key, input);
  return quick && key.startsWith(QUICK_ROOT) ? shootQuick(quick, input) : null;
};

const lookOf = (shot: MenuShot | null, trouble: MenuTrouble | null): MenuLook | null =>
  (shot || trouble ? { shot, trouble: trouble && inTheDraft(trouble) } : null);

const menuShot = (layout: HudLayout, key: string, input: HudMenuLayoutInput): MenuLook | null => {
  const drawn = withPalette(layout);
  const chain = menuChain(drawn, key);
  try {
    const shot = shotOf(drawn, key, input);
    return lookOf(shot, shot && unplacedScreen(chain, shot.placed));
  } catch {
    return lookOf(null, failedScreen(chain, drawn, input));
  }
};

export { menuShot };
