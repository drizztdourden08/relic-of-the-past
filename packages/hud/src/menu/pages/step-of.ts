/* @layer shared-hud @kind logic */
import { siblingsAt } from './siblings-at';
import type { MenuGround } from '../moment.type';

const stepOf = (ground: MenuGround, path: readonly string[]): 1 | -1 => {
  const from = ground.state.path;
  const level = path.findIndex((id, depth) => id !== from[depth]);
  const order = siblingsAt(ground, Math.max(0, level)).map(({ id }) => id);
  return order.indexOf(path[level] ?? '') < order.indexOf(from[level] ?? '') ? -1 : 1;
};

export { stepOf };
