/* @layer bridge-wasm @kind logic */
import { apItemText } from './ap-item-text';
import { gameOfPlayer } from './game-of-player';
import { ITEM_LINES } from './named-log-line.constants';

const namedLogLine = (line: string): string => {
  for (const pattern of ITEM_LINES) {
    const { before = '', item, after = '', owner } = pattern.exec(line)?.groups ?? {};
    if (item !== undefined) return `${before}${apItemText(item, owner === undefined ? undefined : gameOfPlayer(owner))}${after}`;
  }
  return line;
};

export { namedLogLine };
