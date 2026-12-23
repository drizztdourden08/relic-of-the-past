/* @layer renderer-hud @kind logic */
import { PAUSE_MARKS } from '../PauseText.constants';
import { glyphOf } from './glyph-of';

const hasRaisedMark = (text: string): boolean =>
  [...text.toUpperCase()].some((char) => {
    const mark = glyphOf(char)?.mark;
    return mark ? PAUSE_MARKS[mark].raised : false;
  });

export { hasRaisedMark };
