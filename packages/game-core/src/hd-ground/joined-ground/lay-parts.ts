/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { rectMoved, rectShared } from '../../shadow-casting/joined-land';
import type { Rect } from '../../shadow-casting/joined-land';
import type { GroundPlace } from '../ground-bake';
import type { KnownPlace, LaidParts } from './create-joined-bake.type';
import type { JoinedGround } from './joined-ground.type';
import { partUploads } from './part-uploads';

const isAtHome = (known: KnownPlace | undefined, { home, ground }: GroundPlace): known is KnownPlace =>
  known?.ground === ground && known.home[0] === home[0] && known.home[1] === home[1];

const inPixels = ({ left, top, right, bottom }: Rect): Rect => ({ left: left * TILE_PX, top: top * TILE_PX, right: right * TILE_PX, bottom: bottom * TILE_PX });

const layParts = ({ gl, bake, laid }: LaidParts, { window, parts }: JoinedGround): readonly Rect[] => {
  const whole: Rect = { left: 0, top: 0, right: bake.width, bottom: bake.height };
  return parts.flatMap((part): Rect[] => {
    const { key, ground, version, changed, home } = part, known = laid.get(key), across = home[0] - window.left, down = home[1] - window.top;
    const box = rectShared(whole, rectMoved({ left: 0, top: 0, right: ground.width, bottom: ground.height }, across, down)), isKnown = isAtHome(known, part), isSame = isKnown && known.version === version;
    if (!box || isSame) return [];
    const patch = isKnown && known.version + 1 === version && changed ? rectShared(box, rectMoved(inPixels(changed), across, down)) : box;
    if (!patch) return [];
    for (const upload of partUploads(gl, bake, part, { window, bounds: patch })) upload();
    return [patch];
  });
};

export { layParts };
