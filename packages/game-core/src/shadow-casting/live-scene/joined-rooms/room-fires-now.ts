/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../../light-switches';
import { NO_FIRES, roomFireKeepers } from '../../../real-fire';
import type { BurningFire, FireSpot } from '../../../real-fire';
import type { KeptRoom } from './joined-rooms.type';

const shownFires = ({ seen: { shareAt }, keeper: { state, shown } }: KeptRoom): readonly FireSpot[] => {
  const mark = state.fires.map(({ x, y }) => (shareAt(x, y) > 0 ? 1 : 0)).join('');
  if (shown.from !== state.fires || shown.mark !== mark) Object.assign(shown, { from: state.fires, mark, fires: mark.includes('0') ? state.fires.filter((_, at) => mark[at] === '1') : state.fires });
  return lightSwitches.realFire ? shown.fires : NO_FIRES;
};

const roomFiresNow = (room: KeptRoom, time: number): readonly BurningFire[] => roomFireKeepers.of(room.seen.room.index, shownFires(room), time);

export { roomFiresNow };
