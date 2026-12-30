/* @layer shared-hud @kind logic */
import { LARGE_LAYOUTS } from './large-layouts.constants';

const plainLayoutId = (id: string): string =>
  Object.keys(LARGE_LAYOUTS).find((plain) => LARGE_LAYOUTS[plain] === id) ?? id;

export { plainLayoutId };
