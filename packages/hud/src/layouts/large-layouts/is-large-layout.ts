/* @layer shared-hud @kind logic */
import { plainLayoutId } from './plain-layout-id';

const isLargeLayout = (id: string): boolean => plainLayoutId(id) !== id;

export { isLargeLayout };
