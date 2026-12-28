/* @layer renderer-widgets @kind logic */
import { ANY_DEVICE, buildInputSample, isBindingDown } from '@rotp/input-mapping';
import type { InputSample } from '@rotp/input-mapping';
import { KEYBOARD } from '../ControlsWidget.constants';
import type { LiveControl, PressSource } from '../ControlsWidget.type';

const statesOf = (hidStates: PressSource['hidStates'], device: string): PressSource['hidStates'] => {
  if (device === ANY_DEVICE || device === KEYBOARD) return hidStates;
  const state = hidStates.get(device);
  return new Map(state ? [[device, state]] : []);
};

const pressedIds = (controls: readonly LiveControl[], { allPressedKeys, hidStates, allowed }: PressSource): ReadonlySet<string> => {
  const samples = new Map<string, InputSample>();
  const sampleFor = (device: string): InputSample => {
    const sample = samples.get(device) ?? buildInputSample(allPressedKeys, statesOf(hidStates, device), allowed);
    samples.set(device, sample);
    return sample;
  };
  return new Set(controls.filter(({ binding, device }) => isBindingDown(binding, sampleFor(device))).map(({ id }) => id));
};

export { pressedIds };
