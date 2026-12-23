/* @layer renderer-lib @kind logic */
import { isBindingDown } from '@rotp/input-mapping';
import { pressBindings } from '../menu-presses';
import type { QuickMenuFrame, QuickMenuListener } from './quick-menu.type';

const cancelDown = ({ sample, bindings }: QuickMenuFrame, { cancel }: QuickMenuListener): boolean =>
  pressBindings(bindings.core).some(([press, binding]) => press === cancel && isBindingDown(binding, sample));

export { cancelDown };
