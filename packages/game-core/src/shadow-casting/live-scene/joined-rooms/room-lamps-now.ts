/* @layer bridge-wasm @kind logic */
import type { SceneLamp } from '../../height-scene';
import type { Rect } from '../../joined-land';
import { SHARE_STEPS } from './joined-rooms.constants';
import type { KeptRoom } from './joined-rooms.type';

const stepped = (share: number): number => Math.round(share * SHARE_STEPS) / SHARE_STEPS;

const roomLampsNow = ({ seen: { home, shareAt }, keeper: { state } }: KeptRoom, window: Rect, share: number): readonly SceneLamp[] => {
  const across = home[0] - window.left, down = home[1] - window.top;
  return (state.scene?.lamps ?? []).flatMap((lamp): SceneLamp[] => {
    const own = stepped(shareAt(lamp.x, lamp.y) * state.flames) * share;
    if (own <= 0) return [];
    const moved = { ...lamp, x: lamp.x + across, y: lamp.y + down, strength: lamp.strength * own, at: [lamp.x, lamp.y] as const };
    return [lamp.top === undefined ? moved : { ...moved, top: lamp.top + down }];
  });
};

export { roomLampsNow };
