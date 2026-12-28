/* @layer renderer-widgets @kind logic */
import { ANY_DEVICE, buildInputSample, isBindingDown } from '@rotp/input-mapping';
import type { InputSample } from '@rotp/input-mapping';
import { KEYBOARD_KEY } from '@app/input-display';
import type { LiveControl, PressSource } from '../ControlsWidget.type';

const pressedIds = (controls: readonly LiveControl[], { keys, readings, mapping }: PressSource): ReadonlySet<string> => {
  if (!mapping) return new Set();
  const held = new Set(keys);
  const allowed = { keyboard: mapping.allowed.keyboard, gamepadKeys: new Set(mapping.allowed.pads) };
  const samples = new Map<string, InputSample>();
  const sampleFor = (device: string): InputSample => {
    const isOnePad = device !== ANY_DEVICE && device !== KEYBOARD_KEY;
    const states = Object.entries(readings).filter(([key]) => !isOnePad || key === device);
    const sample = samples.get(device) ?? buildInputSample(held, new Map(states), allowed);
    samples.set(device, sample);
    return sample;
  };
  return new Set(controls.filter(({ binding, device }) => isBindingDown(binding, sampleFor(device))).map(({ id }) => id));
};

export { pressedIds };
