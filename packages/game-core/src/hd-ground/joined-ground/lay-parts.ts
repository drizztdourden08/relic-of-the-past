/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { rectMoved, rectShared } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import type { LaidParts } from './create-joined-bake.type';
import type { JoinedGround } from './joined-ground.type';
import { layPart } from './lay-part';

const inPixels = ({ left, top, right, bottom }: Rect): Rect => ({ left: left * TILE_PX, top: top * TILE_PX, right: right * TILE_PX, bottom: bottom * TILE_PX });

const layParts = ({ gl, bake, laid, hasMoved }: LaidParts, { window, parts }: JoinedGround): readonly Rect[] => {
  const whole: Rect = { left: 0, top: 0, right: bake.width, bottom: bake.height };
  return parts.flatMap((part): Rect[] => {
    const { key, ground, version, changed, home } = part, known = laid.get(key), across = home[0] - window.left, down = home[1] - window.top;
    const box = rectShared(whole, rectMoved({ left: 0, top: 0, right: ground.width, bottom: ground.height }, across, down)), isKnown = known?.ground === ground, isSame = isKnown && known.version === version;
    if (!box || (isSame && !hasMoved)) return [];
    layPart(gl, bake, part, window);
    if (isSame) return [];
    return [isKnown && known.version + 1 === version && changed ? rectMoved(inPixels(changed), across, down) : box];
  });
};

export { layParts };
