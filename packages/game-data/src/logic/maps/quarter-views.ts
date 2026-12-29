/* @layer shared-game @kind logic */
import type { MapRoom } from '../../data';
import type { MapItems, MapSave } from './map-save.type';
import { FIRST_QUARTER_BIT } from './map-view.constants';
import type { QuarterView, QuarterViews } from './map-view.type';

const quarterViews = (id: number, room: MapRoom, items: MapItems, save: MapSave): QuarterViews => {
  const word = save.roomWord(id);
  const isLit = !room.dark || save.isSeen('light', id);
  const viewOf = (quarter: number): QuarterView => {
    if (room.quarters[quarter] !== '1') return 'none';
    if (isLit && (word & (FIRST_QUARTER_BIT >> quarter)) !== 0) return 'full';
    return items.map ? 'shape' : 'none';
  };
  return [viewOf(0), viewOf(1), viewOf(2), viewOf(3)];
};

export { quarterViews };
