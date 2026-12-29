/* @layer shared-hud @kind logic */
import { CONTROLLER_MAPS } from '../../data/controllers';
import { keyFrame } from './key-frame';
import type { HudControlSpot, HudControls } from '../../types/hud-controls';
import type { ControlCross, ControlGroups, FrameLook } from './expand-controls.type';

const controlGroups = ({ kind, slots }: HudControls, { lean, roomy: isRoomy }: FrameLook): ControlGroups => {
  const { top, face: close, roomy, dpad, more, keys, pitch = 1 } = CONTROLLER_MAPS[kind];
  const face = isRoomy ? roomy?.face ?? close : close;
  const slotAt = new Map(slots.flatMap(({ at, slot }) => (at === null ? [] : [[at, slot] as const])));
  const crossOf = (frame: readonly HudControlSpot[]): ControlCross => ({
    frame,
    held: frame.flatMap((spot) => {
      const slot = slotAt.get(spot.at);
      return slot === undefined ? [] : [{ ...spot, slot }];
    }),
  });

  const slotsAt = (names: readonly string[] = []): number[] => names.flatMap((at) => slotAt.get(at) ?? []);

  const crosses = { face: crossOf(keys ? keyFrame(keys, new Set(slotAt.keys()), { pitch, lean }) : face), dpad: crossOf(dpad) };
  const above = { left: slotsAt(top?.left), right: slotsAt(top?.right) };
  const placed = new Set([
    ...[...crosses.face.held, ...crosses.dpad.held].map(({ slot }) => slot), ...above.left, ...above.right,
  ]);
  const known = slotsAt(more).filter((slot) => !placed.has(slot));
  const named = new Set([...placed, ...known]);
  return { ...crosses, top: above, more: [...known, ...slots.map(({ slot }) => slot).filter((slot) => !named.has(slot))] };
};

export { controlGroups };
