/* @layer renderer-app @kind logic */
import type { LiveQuarter } from './hand-play.type';

const quarterNames = (quarters: readonly LiveQuarter[]): string =>
  quarters.map(({ screenId, screen }) => screenId ?? `screen index ${screen.screenIndex}`).join(', ');

export { quarterNames };
