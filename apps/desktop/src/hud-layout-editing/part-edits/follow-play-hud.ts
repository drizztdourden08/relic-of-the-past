/* @layer renderer-components @kind logic */
import type { HudLayout, HudMenu } from '@rotp/hud';
import type { Addresses } from './part-edits.type';

const followed = <T extends Pick<HudMenu, 'playHud'>>(holder: T, moved: Addresses): T => {
  const { playHud } = holder;
  return Array.isArray(playHud) ? { ...holder, playHud: playHud.map((id) => moved.get(id) ?? id) } : holder;
};

const followPlayHud = (layout: HudLayout, moved: Addresses | undefined): HudLayout => {
  const { menu, quick } = layout;
  if (!moved?.size) return layout;
  return {
    ...layout,
    ...(menu && { menu: followed(menu, moved) }),
    ...(quick && { quick: followed(quick, moved) }),
  };
};

export { followPlayHud };
