/* @layer renderer-lib @kind logic */
import { sameControl } from '@rotp/input-mapping';
import { FIXED_PRESSES } from './menu-presses.constants';
import { pressBindings } from './press-bindings';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import type { MenuControl } from './menu-presses.type';

const isFixed = ({ presses }: MenuControl): boolean => presses.some(press => FIXED_PRESSES.includes(press));

const menuControls = (use: ExtraVerbUse): MenuControl[] => {
  const controls: MenuControl[] = [];
  const controlAt = (binding: MenuControl['binding']): number =>
    controls.findIndex(control => sameControl(control.binding, binding));

  for (const [press, binding] of pressBindings(use)) {
    if (binding.type === 'none') continue;
    const at = controlAt(binding);
    if (at < 0) controls.push({ binding, presses: [press], slot: null });
    else controls[at] = { ...controls[at], presses: [...controls[at].presses, press] };
  }

  for (const { binding, index } of use.bindings.slots) {
    if (binding.type === 'none') continue;
    const at = controlAt(binding);
    if (at < 0) controls.push({ binding, presses: [], slot: index });
    else if (!isFixed(controls[at])) controls[at] = { ...controls[at], slot: index };
  }

  return controls;
};

export { menuControls };
