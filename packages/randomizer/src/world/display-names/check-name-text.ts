/* @layer shared-game @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { namedText } from '../options/named-text';
import { dungeonNameText } from './dungeon-name-text';

const checkNameText = (check: CheckId): string => {
  const { name, dungeonId } = getCheck(check);
  const own = namedText(`record-checks:${check}.name`, name);
  return dungeonId === undefined ? own : `${dungeonNameText(dungeonId)}: ${own}`;
};

export { checkNameText };
