/* @layer shared-hud @kind logic */
import { CONTROLLER_MAPS } from '../../data/controllers';
import { keyFrame } from './key-frame';
import type { HudControlSpot, HudControls } from '../../types/hud-controls';
import type { ControlCross, ControlGroups } from './expand-controls.type';

const controlGroups = ({ kind, slots }: HudControls): ControlGroups => {
  const { face, dpad, more, keys, pitch = 1 } = CONTROLLER_MAPS[kind];
  const slotAt = new Map(slots.flatMap(({ at, slot }) => (at === null ? [] : [[at, slot] as const])));
  const crossOf = (frame: readonly HudControlSpot[]): ControlCross => ({
    frame,
    held: frame.flatMap((spot) => {
      const slot = slotAt.get(spot.at);
      return slot === undefined ? [] : [{ ...spot, slot }];
    }),
  });

  const crosses = { face: crossOf(keys ? keyFrame(keys, new Set(slotAt.keys()), pitch) : face), dpad: crossOf(dpad) };
  const placed = new Set([...crosses.face.held, ...crosses.dpad.held].map(({ slot }) => slot));
  const known = more.flatMap((at) => slotAt.get(at) ?? []).filter((slot) => !placed.has(slot));
  const named = new Set([...placed, ...known]);
  return { ...crosses, more: [...known, ...slots.map(({ slot }) => slot).filter((slot) => !named.has(slot))] };
};

export { controlGroups };
