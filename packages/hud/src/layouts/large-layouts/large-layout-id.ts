/* @layer shared-hud @kind logic */
import { LARGE_LAYOUTS } from './large-layouts.constants';
import { plainLayoutId } from './plain-layout-id';

const largeLayoutId = (id: string): string | null => LARGE_LAYOUTS[plainLayoutId(id)] ?? null;

export { largeLayoutId };
