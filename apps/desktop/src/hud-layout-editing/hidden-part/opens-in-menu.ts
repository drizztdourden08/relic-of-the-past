/* @layer renderer-components @kind logic */
import type { HudLayout, HudMenuLayoutInput } from '@rotp/hud';
import { menuShot } from '../menu-preview';
import { draftId } from './draft-id';
import type { PartSpot } from './hidden-part.type';
import { sameSpot } from './same-spot';

const opensInMenu = (layout: HudLayout, key: string, input: HudMenuLayoutInput, spot: PartSpot): boolean => {
  const look = menuShot(layout, key, input);
  if (!look) return false;
  const { shot, trouble } = look;
  if (trouble) return trouble.code !== 'failed' && !sameSpot(trouble, spot);
  return shot.placed.some(({ id }) => draftId(id) === spot.element);
};

export { opensInMenu };
