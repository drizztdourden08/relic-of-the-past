/* @layer renderer-hud @kind logic */
import { wrapName } from '../../PauseMenuView/behavior/wrap-name';
import { NAME_COLUMNS } from '../EnhancedPauseView.constants';

const wrapItemName = (name: string): readonly string[] => {
  const lines = wrapName(name);
  if (!name || lines.join('')) return lines;
  const chars = [...name];
  if (chars.length <= NAME_COLUMNS) return [name];
  const half = Math.ceil(chars.length / 2);
  return [chars.slice(0, half).join(''), chars.slice(half).join('')];
};

export { wrapItemName };
