/* @layer renderer-components @kind logic */
import { getCheck, getItem, itemGroupById } from '@rotp/game-data';
import type { Requirement } from '@rotp/game-data';
import { checkName, itemName } from '@app/game/record-text';
import { dynamicText } from '../../../behavior/dynamic-text';
import { ALL_SEPARATOR, COUNT_KEYS, NEEDS_COUNT_KEY, NEEDS_NEVER_KEY, NEEDS_NOTHING_KEY, NEEDS_OR_KEY } from '../StoryTab.constants';
import type { CountRequirement } from '../StoryTab.type';

const countText = ({ count: { groupId, n } }: CountRequirement): string => (
  dynamicText(COUNT_KEYS[groupId] ?? NEEDS_COUNT_KEY, { n, group: itemGroupById(groupId)?.label ?? groupId })
);

const requirementText = (req: Requirement | undefined): string => {
  if (req === undefined) return dynamicText(NEEDS_NOTHING_KEY);
  if ('impossible' in req) return dynamicText(NEEDS_NEVER_KEY);
  if ('itemId' in req) return itemName(getItem(req.itemId));
  if ('checkId' in req) return checkName(getCheck(req.checkId));
  if ('count' in req) return countText(req);
  if ('allOf' in req) return req.allOf.map(requirementText).join(ALL_SEPARATOR);
  const ways = req.anyOf.map((way) => {
    const text = requirementText(way);
    return 'allOf' in way && way.allOf.length > 1 ? `(${text})` : text;
  });
  return ways.length === 0 ? dynamicText(NEEDS_NEVER_KEY) : ways.reduce((left, right) => dynamicText(NEEDS_OR_KEY, { left, right }));
};

export { requirementText };
