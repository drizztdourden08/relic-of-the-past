/* @layer renderer-components @kind logic */
import { getCheck, getDungeon, getItem } from '@rotp/game-data';
import type { PresetPlan } from '@rotp/navigation';
import { checkName, itemName, placeName } from '@app/game/record-text';
import type { PlanSummary } from '../PresetPicker.type';
import { refusedLine } from './refused-line';

const planSummary = ({ items, checks, dungeonsDone, refused }: PresetPlan): PlanSummary => {
  const records = checks.map((id) => getCheck(id));
  const events = records.filter(({ kind }) => kind === 'event');
  return {
    items: items.map((id) => itemName(getItem(id))),
    dungeons: dungeonsDone.map((id) => placeName(getDungeon(id))),
    story: events.map((event) => checkName(event)),
    marked: records.length - events.length,
    refused: refused.map(refusedLine),
  };
};

export { planSummary };
