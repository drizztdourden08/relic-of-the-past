/* @layer renderer-hud @kind logic */
import { DPAD_ARMS } from '@rotp/input-mapping';
import type { DpadArm } from '@rotp/input-mapping';
import { heldArms } from '@app/hud/dpad-picture';
import type { GlyphArtProps } from '../HudNodeArt.type';

const litArms = ({ controls }: GlyphArtProps['content'], scope: GlyphArtProps['dataScope']): ReadonlySet<DpadArm> => {
  const pressed = controls?.slots.find(({ slot }) => slot === scope.pressed_slot)?.at;
  return new Set([...heldArms(scope.dpad_held ?? 0), ...DPAD_ARMS.filter((arm) => arm === pressed)]);
};

export { litArms };
