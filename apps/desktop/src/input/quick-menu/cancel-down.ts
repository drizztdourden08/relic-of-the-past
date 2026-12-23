/* @layer renderer-lib @kind logic */
import { isBindingDown } from '@rotp/input-mapping';
import { pressBindings } from '../menu-presses';
import type { QuickMenuFrame, QuickMenuListener } from './quick-menu.type';

const cancelDown = (frame: QuickMenuFrame, { cancel }: QuickMenuListener): boolean =>
  pressBindings(frame).some(([press, binding]) => press === cancel && isBindingDown(binding, frame.sample));

export { cancelDown };
