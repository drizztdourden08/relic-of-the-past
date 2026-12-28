/* @layer renderer-widgets @kind logic */
import { KEYBOARD_KEY } from '@app/input-display';
import type { DisplayPad, InputDisplay } from '@app/input-display';

const shownPad = ({ pads, active }: InputDisplay, chosen: string): DisplayPad | null => {
  if (chosen === KEYBOARD_KEY) return null;
  return pads.find(({ key }) => key === chosen) ?? pads.find(({ key }) => key === active) ?? null;
};

export { shownPad };
