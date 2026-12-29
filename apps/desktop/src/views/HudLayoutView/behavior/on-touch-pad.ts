/* @layer renderer-hud @kind logic */
import { clearOfTouch, onTouchButtons } from '@rotp/hud';
import type { HudTouchPad } from '@rotp/hud';
import type { PlacedLayout } from '../HudLayoutView.type';

const onTouchPad = (placed: PlacedLayout, pad: HudTouchPad | null): PlacedLayout => {
  if (!pad) return placed;
  return {
    ...placed,
    buttons: onTouchButtons(placed.buttons, pad.spots, pad.view),
    rest: clearOfTouch(placed.bands, pad),
  };
};

export { onTouchPad };
