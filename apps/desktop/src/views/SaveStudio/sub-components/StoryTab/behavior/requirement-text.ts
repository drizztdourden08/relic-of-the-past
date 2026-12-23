/* @layer renderer-components @kind logic */
import { getCheck, getItem, itemGroupById } from '@rotp/game-data';
import type { Requirement } from '@rotp/game-data';
import { checkName, itemName } from '@app/game/record-text';
import { dynamicText } from '../../../behavior/dynamic-text';
import { ALL_SEPARATOR, NEEDS_COUNT_KEY, NEEDS_NEVER_KEY, NEEDS_NOTHING_KEY, NEEDS_OR_KEY } from '../StoryTab.constants';

/** What a record needs, as one line: items and events by name, "all of" as a list, "any of" joined by "or". */
const requirementText = (req: Requirement | undefined): string => {
  if (req === undefined) return dynamicText(NEEDS_NOTHING_KEY);
  if ('impossible' in req) return dynamicText(NEEDS_NEVER_KEY);
  if ('itemId' in req) return itemName(getItem(req.itemId));
  if ('checkId' in req) return checkName(getCheck(req.checkId));
  if ('count' in req) {
    const { groupId, n } = req.count;
    return dynamicText(NEEDS_COUNT_KEY, { n, group: itemGroupById(groupId)?.label ?? groupId });
  }
  if ('allOf' in req) return req.allOf.map(requirementText).join(ALL_SEPARATOR);
  const ways = req.anyOf.map((way) => {
    const text = requirementText(way);
    return 'allOf' in way && way.allOf.length > 1 ? `(${text})` : text;
  });
  return ways.length === 0 ? dynamicText(NEEDS_NEVER_KEY) : ways.reduce((left, right) => dynamicText(NEEDS_OR_KEY, { left, right }));
};

export { requirementText };
