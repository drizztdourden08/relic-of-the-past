/* @layer shared-hud @kind logic */
import type { MenuGround } from '../moment.type';
import type { LeveledRoot } from './locate.type';

const rootsOf = ({ menu, chain, panel }: MenuGround): LeveledRoot[] => (panel ? [{ root: panel.root, level: 0 }] : [
  { root: menu.shell, level: 0 },
  ...chain.flatMap(({ root }, depth) => (root ? [{ root, level: depth + 1 }] : [])),
]);

export { rootsOf };
