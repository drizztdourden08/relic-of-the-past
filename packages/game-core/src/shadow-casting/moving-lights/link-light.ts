/* @layer bridge-wasm @kind logic */
import type { CoreCast, CoreLightFrame } from '../core-frame';
import { FACING_ANGLES, FOLLOW_MS, HAND_AHEAD_PX, LINK_CAST, LINK_LIGHT, NO_LIGHTS, SWING_MS, WHOLE_TURN } from './moving-lights.constants';
import type { LightSource, LightSourceFrame, LinkFlame, MovingLight } from './moving-lights.type';

const nearestTurn = (from: number, to: number): number => {
  const turn = (to - from) % WHOLE_TURN;
  if (turn > WHOLE_TURN / 2) return turn - WHOLE_TURN;
  return turn < -WHOLE_TURN / 2 ? turn + WHOLE_TURN : turn;
};

const goToward = (flame: LinkFlame, angle: number, spot: { x: number; y: number }, step: number): LinkFlame => {
  const swing = 1 - Math.exp(-step / SWING_MS), follow = 1 - Math.exp(-step / FOLLOW_MS);
  return {
    angle: flame.angle + nearestTurn(flame.angle, angle) * swing,
    x: flame.x + (spot.x - flame.x) * follow, y: flame.y + (spot.y - flame.y) * follow,
  };
};

const lightOf = ({ angle, x, y }: LinkFlame, spot: { x: number; y: number }, carrier: number): MovingLight => {
  const way = [Math.cos(angle), Math.sin(angle)] as const;
  return {
    id: 'link', kind: LINK_LIGHT, carrier, isItself: false, isPlain: false, lift: 0, share: 1, way,
    x: spot.x + x + way[0] * HAND_AHEAD_PX, y: spot.y + y + way[1] * HAND_AHEAD_PX,
  };
};

const isLampLit = ({ room, hasLinkLight }: CoreLightFrame): boolean => (room?.isDark ? room.hasCone : hasLinkLight);

const isUnderCover = ({ room }: CoreLightFrame, { isUnder }: CoreCast): boolean => room === null && isUnder;

const createLinkLight = (): LightSource => {
  let flame: LinkFlame | null = null, last = { x: 0, y: 0, time: 0 };

  const find = ({ core, time }: LightSourceFrame) => {
    const at = core.casts.findIndex(({ kind }) => kind === LINK_CAST), link = core.casts[at];
    if (!isLampLit(core) || !link || link.right < link.left) {
      flame = null;
      return NO_LIGHTS;
    }
    const spot = { x: (link.left + link.right + 1) / 2, y: link.ground >= 0 ? link.ground : link.bottom + 1 };
    const angle = FACING_ANGLES[core.facing] ?? 0;
    const step = Math.min(100, Math.max(0, time - last.time));
    const moved = { x: last.x - spot.x, y: last.y - spot.y }, isNear = Math.hypot(moved.x, moved.y) < 24;
    const before = flame ?? { angle, x: 0, y: 0 };
    flame = goToward(isNear ? { ...before, x: before.x + moved.x * 0.5, y: before.y + moved.y * 0.5 } : before, angle, { x: 0, y: 0 }, step);
    last = { ...spot, time };
    return { lights: [{ ...lightOf(flame, spot, at + 1), isCovered: isUnderCover(core, link) }], glows: [] };
  };

  return { kinds: () => [], find };
};

export { createLinkLight };
