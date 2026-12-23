/* @layer renderer-hud @kind logic */
import { HINT_COLUMNS } from '../EnhancedPauseView.constants';

const wrapHint = (text: string): readonly string[] =>
  text.split(/\s+/).filter(Boolean).reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    if (last === undefined || [...last].length + 1 + [...word].length > HINT_COLUMNS) return [...lines, word];
    return [...lines.slice(0, -1), `${last} ${word}`];
  }, []);

export { wrapHint };
