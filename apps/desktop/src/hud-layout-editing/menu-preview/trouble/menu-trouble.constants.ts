/* @layer renderer-components @kind constants */
import type { HudContainer } from '@rotp/hud';

const SHELL_KEY = 'menu.shell';
const PAGES_KEY = 'menu.pages';
const SHELL_LEVEL = -1;
const INNER_MARK = '.';

const PROBE: HudContainer = { kind: 'container', id: 'probe', direction: 'column', children: [] };

export { INNER_MARK, PAGES_KEY, PROBE, SHELL_KEY, SHELL_LEVEL };
