/* @layer renderer-app @kind logic */
import type { OrientationLayout, TouchEmit } from '@rotp/features';
import { buildPadState, movementRadiusPx, readDpad, readStick } from '@rotp/input-mapping';
import type { DpadReading, ScreenBox } from '@rotp/input-mapping';
import { IDLE_VIEW } from '../TouchControls.constants';
import type { TouchSession, TouchViewState } from '../TouchControls.type';
import { DIRECTIONS } from './derive-touch-state.constants';
import type { Derived } from './derive-touch-state.type';

const axesOf = ({ up, down, left, right }: DpadReading): [number, number] => [Number(right) - Number(left), Number(down) - Number(up)];

const deriveTouchState = (
  sessions: ReadonlyMap<number, TouchSession>, layout: OrientationLayout, box: ScreenBox, dpadIsStick = false,
): Derived => {
  const pressed = new Set<string>();
  const emits = new Set<TouchEmit>();
  let stickAxes: [number, number] | null = null;
  let view: TouchViewState = IDLE_VIEW;

  for (const session of sessions.values()) {
    if (session.kind === 'button' && session.buttonId !== null) {
      const button = layout.buttons.find((b) => b.id === session.buttonId);
      if (button) {
        pressed.add(button.id);
        emits.add(button.emit);
      }
    }
    if (session.kind !== 'movement') continue;
    const radius = movementRadiusPx(layout, box);
    if (layout.movementType === 'dpad') {
      const dpad = readDpad(session.point, session.base, radius);
      if (dpadIsStick) stickAxes = axesOf(dpad);
      else DIRECTIONS.filter((dir) => dpad[dir]).forEach((dir) => emits.add(dir));
      view = { ...view, dpad };
      continue;
    }
    const { deadZone } = layout.movements[layout.movementType];
    const reading = readStick({ base: session.base, thumb: session.point }, radius, deadZone);
    stickAxes = reading.axes;
    const knob = { x: reading.base.x + reading.axes[0] * radius, y: reading.base.y + reading.axes[1] * radius };
    view = { ...view, stick: { base: reading.base, knob } };
  }

  return { view: { ...view, pressed }, pad: buildPadState(emits, stickAxes) };
};

export { deriveTouchState };
