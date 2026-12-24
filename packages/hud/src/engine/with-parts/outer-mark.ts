/* @layer shared-hud @kind logic */
import { mapStrings } from './map-strings';
import { OUTER_MARK, OUTER_RUN } from './with-parts.constants';

const markOuter = <T>(value: T, isAddress: boolean): T => mapStrings(value, (text) => {
  if (text.includes(OUTER_MARK)) return text.replace(OUTER_RUN, (run) => `${run}${OUTER_MARK}`);
  return isAddress ? `${OUTER_MARK}${text}` : text;
});

const dropOuter = <T>(value: T): T => mapStrings(value, (text) => text.replace(OUTER_RUN, (run) => run.slice(1)));

const outerMark = { add: markOuter, drop: dropOuter };

export { outerMark };
