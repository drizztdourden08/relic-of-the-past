/* @layer shared-storage @kind logic */
import { BXEL_NAME_MAX } from './bxel.constants';

const bxelName = (text: string, taken: ReadonlySet<string> = new Set()): string => {
  const plain = text.replace(/[^A-Za-z0-9 _-]/g, '').trim().slice(0, BXEL_NAME_MAX) || 'Sprite';
  if (!taken.has(plain.toLowerCase())) return plain;
  let count = 2;
  while (taken.has(`${plain} ${count}`.toLowerCase())) count += 1;
  return `${plain} ${count}`;
};

export { bxelName };
