/* @layer shared-hud @kind logic */
import { PATH_MARK } from './pages.constants';

const pathKey = (path: readonly string[]): string => path.join(PATH_MARK);

export { pathKey };
