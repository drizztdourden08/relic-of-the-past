/* @layer shared-game @kind logic */
import type { RevealRule } from '../../data';
import type { MapSave } from './map-save.type';
import { FIRST_DOOR_BIT } from './map-view.constants';

const isRevealed = (rule: RevealRule | undefined, save: MapSave): boolean => {
  if (rule === undefined) return true;
  if (rule === 'never') return false;
  if ('doors' in rule) return rule.doors.some(([room, door]) => (save.roomWord(room) & (FIRST_DOOR_BIT >> door)) !== 0);
  if ('area' in rule) return (save.areaFlags(rule.area) & rule.flag) !== 0;
  if ('place' in rule) return save.isSeen('place', rule.place);
  if ('seen' in rule) return save.isSeen(rule.seen, rule.room);
  return (save.roomWord(rule.room) & rule.flag) !== 0;
};

export { isRevealed };
