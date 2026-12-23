/* @layer renderer-components @kind logic */
import { getCheck, getDungeon, getItem } from '@rotp/game-data';
import type { PresetPlan, PresetRefusal } from '@rotp/navigation';
import { checkName, itemName, placeName } from '@app/game/record-text';
import { dynamicText } from '../../../behavior/dynamic-text';
import { refusalText } from '../../../behavior/refusal-text';
import { REFUSED_LINE_KEY } from '../PresetPicker.constants';
import type { PlanSummary, RefusedLine } from '../PresetPicker.type';

const refusedLine = ({ checkId, refusal }: PresetRefusal): RefusedLine => ({
  id: checkId,
  text: dynamicText(REFUSED_LINE_KEY, { name: checkName(getCheck(checkId)), reason: refusalText(refusal) }),
});

/** A plan in names: the items it hands over, the dungeons it clears, the events it marks, and what it could not write. */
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
