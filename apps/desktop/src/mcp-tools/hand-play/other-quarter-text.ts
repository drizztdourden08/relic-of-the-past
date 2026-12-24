/* @layer renderer-app @kind logic */
import type { LiveQuarter, LiveScreen } from './hand-play.type';
import { quarterNames } from './quarter-names';

const otherQuarterText = ({ quarters }: LiveScreen, quarter: LiveQuarter): string =>
  `this exit is on ${quarterNames([quarter])} and Link is on ${quarterNames(quarters.slice(0, 1))}, another quarter of the `
  + 'same area: call rotp_stand_at_exit with the same id and screen, which walks him there, then call again';

export { otherQuarterText };
