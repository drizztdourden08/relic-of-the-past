/* @layer renderer-lib @kind logic */
import { sameControl } from '@rotp/input-mapping';
import { FIXED_PRESSES, MOVE_PRESSES } from './menu-presses.constants';
import { pressBindings } from './press-bindings';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import type { MenuControl } from './menu-presses.type';

const isFixed = ({ presses }: MenuControl): boolean => presses.some(press => FIXED_PRESSES.includes(press));

const acceptsPress = (control: MenuControl, press: MenuControl['presses'][number], navigatePad: boolean): boolean =>
  !control.presses.includes(press) && !(navigatePad && control.presses.some(on => MOVE_PRESSES.includes(on)));

const menuControls = (use: ExtraVerbUse, navigatePad = false): MenuControl[] => {
  const controls: MenuControl[] = [];
  const controlAt = (binding: MenuControl['binding']): number =>
    controls.findIndex(control => sameControl(control.binding, binding));

  for (const [press, binding] of pressBindings(use, navigatePad)) {
    if (binding.type === 'none') continue;
    const at = controlAt(binding);
    const found = controls[at];
    if (!found) controls.push({ binding, presses: [press], slot: null });
    else if (acceptsPress(found, press, navigatePad)) controls[at] = { ...found, presses: [...found.presses, press] };
  }

  for (const { binding, index } of use.bindings.slots) {
    if (binding.type === 'none') continue;
    const at = controlAt(binding);
    const found = controls[at];
    if (!found) controls.push({ binding, presses: [], slot: index });
    else if (!isFixed(found)) controls[at] = { ...found, slot: index };
  }

  return controls;
};

export { menuControls };
