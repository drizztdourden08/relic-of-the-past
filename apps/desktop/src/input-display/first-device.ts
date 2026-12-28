/* @layer renderer-lib @kind logic */
import { deviceKeyFor } from '@rotp/input-mapping';
import { KEYBOARD_KEY } from './input-display.constants';
import type { DisplaySetup, InputDisplay } from './input-display.type';

const isKept = ({ pads }: DisplaySetup, { active, mapping }: InputDisplay): boolean =>
  mapping !== null && (active === KEYBOARD_KEY || pads.some(({ key }) => key === active));

const firstDevice = (setup: DisplaySetup, last: InputDisplay): string => {
  if (isKept(setup, last)) return last.active;
  const { pads, mapping } = setup;
  const assigned = mapping?.profile?.assignedDevice;
  const own = assigned ? deviceKeyFor(assigned.vendorId, assigned.productId) : null;
  const bound = pads.find(({ key }) => key === own || mapping?.allowed.pads.includes(key));
  return bound?.key ?? KEYBOARD_KEY;
};

export { firstDevice };
