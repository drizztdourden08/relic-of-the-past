/* @layer renderer-widgets @kind logic */
import type { LiveControl, LivePress } from '../ControlsWidget.type';
import { sameIds } from './same-ids';

const nextPress = (last: LivePress, ids: ReadonlySet<string>, controls: readonly LiveControl[]): LivePress => {
  if (sameIds(last.ids, ids)) return last;
  const fresh = controls.find(({ id }) => ids.has(id) && !last.ids.has(id));
  return { ids, device: fresh?.device ?? last.device };
};

export { nextPress };
