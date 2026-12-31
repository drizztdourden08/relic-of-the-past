/* @layer packages @kind logic */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { REFUSED_SPRITES } from '@rotp/mod-rules/reference';
import { MOVES_FILE, REFUSED_RE } from './refused-sprites-fault.constants';

const refusedSpritesFault = (root: string): string[] => {
  const listed = REFUSED_RE.exec(readFileSync(join(root, MOVES_FILE), 'utf8'))?.[1]?.split(',').map(Number) ?? [];
  return listed.join() === REFUSED_SPRITES.join() ? [] : [`${MOVES_FILE} refuses other sprites than refused-sprites.constants.ts says.`];
};

export { refusedSpritesFault };
