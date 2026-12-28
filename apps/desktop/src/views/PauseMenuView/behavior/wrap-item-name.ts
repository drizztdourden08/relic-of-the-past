/* @layer renderer-hud @kind logic */
import { NAME_PANEL_GRID } from '../PauseMenuView.constants';
import { wrapName } from './wrap-name';

const wrapItemName = (name: string): string[] => {
  const lines = wrapName(name);
  if (!name || lines.join('')) return lines;
  const chars = [...name];
  if (chars.length <= NAME_PANEL_GRID.maxCols) return [name];
  const half = Math.ceil(chars.length / 2);
  return [chars.slice(0, half).join(''), chars.slice(half).join('')];
};

export { wrapItemName };
