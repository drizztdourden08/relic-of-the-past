/* @layer renderer-components @kind logic */
import type { HudLayout } from '@rotp/hud';
import { PANELS_PATH } from './layout-roots.constants';
import type { RootPath } from './layout-roots.type';

const panelPathsOf = ({ menu }: HudLayout): readonly RootPath[] => (menu?.panels ?? []).map((_panel, at) => [...PANELS_PATH, at]);

export { panelPathsOf };
