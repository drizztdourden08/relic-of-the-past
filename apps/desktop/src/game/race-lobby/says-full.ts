/* @layer renderer-lib @kind logic */
import { FULL_REASON } from './race-lobby.constants';

const saysFull = (event: unknown): boolean =>
  typeof event === 'object' && event !== null && 'type' in event && event.type === 'admission' && 'reason' in event && event.reason === FULL_REASON;

export { saysFull };
