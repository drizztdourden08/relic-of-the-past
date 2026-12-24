/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { OutdoorView } from './hand-play.type';

const hasPendingEvent = ({ area, eventByte }: OutdoorView): boolean =>
  all('check').some(({ kind, gameId }) =>
    kind === 'event' && gameId?.owScreen === area && gameId.mask !== undefined && (eventByte & gameId.mask) === 0);

export { hasPendingEvent };
