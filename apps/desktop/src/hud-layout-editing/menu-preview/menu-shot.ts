/* @layer renderer-components @kind logic */
import { withPalette } from '@rotp/hud';
import type { HudLayout, HudMenuLayoutInput } from '@rotp/hud';
import type { CurrentRoot } from '../layout-roots';
import { baseId } from '../node-marks/base-id';
import { MENU_ROOT, QUICK_ROOT } from './menu-preview.constants';
import { shootMenu } from './shoot-menu';
import { shootQuick } from './shoot-quick';
import type { MenuShot } from './menu-preview.type';

const shotOf = (layout: HudLayout, key: string, input: HudMenuLayoutInput): MenuShot | null => {
  const { menu, quick } = withPalette(layout);
  if (menu && key.startsWith(MENU_ROOT)) return shootMenu(menu, key, input);
  return quick && key.startsWith(QUICK_ROOT) ? shootQuick(quick, input) : null;
};

const menuShot = (
  layout: HudLayout, { key, doc }: Pick<CurrentRoot, 'doc' | 'key'>, input: HudMenuLayoutInput,
): MenuShot | null => {
  if (!key.startsWith(MENU_ROOT) && !key.startsWith(QUICK_ROOT)) return null;
  try {
    const shot = shotOf(layout, key, input);
    return shot?.placed.some(({ id }) => baseId(id) === doc.screen.id) ? shot : null;
  } catch {
    return null;
  }
};

export { menuShot };
