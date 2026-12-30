/* @layer shared-input @kind logic */
import { schemeRuntime } from './scheme-runtime-state';

const hasOneItem = (): boolean => schemeRuntime.hasOneItem;

export { hasOneItem };
